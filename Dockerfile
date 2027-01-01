# Pandai landing page — self-hosted via Coolify.
# The Cloudflare Worker runs in local mode (wrangler dev) inside the container.

# ---- Build stage ----
# Image names are standard (no hardcoded mirror). Docker daemon mirrors
# (configured on the host) provide Arvan -> Liara fallback automatically.
FROM oven/bun:1 AS build
WORKDIR /app

# Liara npm mirror (Iran). Fallback to official registry if a package is missing.
ENV NPM_CONFIG_REGISTRY=https://package-mirror.liara.ir/repository/npm/
ENV BUN_INSTALL_REGISTRY=https://package-mirror.liara.ir/repository/npm/

COPY package.json bun.lock ./
# Try Liara mirror first; fall back to official registry on failure.
# --frozen-lockfile is NOT used: the lockfile is macOS-generated and would omit
# the Linux workerd runtime optional dependency needed by wrangler dev.
RUN (bun install) || \
    (export NPM_CONFIG_REGISTRY=https://registry.npmjs.org/ && \
     export BUN_INSTALL_REGISTRY=https://registry.npmjs.org/ && \
     bun install)

COPY . .
RUN bun run build

# ---- Runtime stage ----
# wrangler dev relies on Node's fetch/undici; Bun cannot forward requests, so use Node.
FROM node:22 AS runner
WORKDIR /app

# Keep wrangler/KV state on a mounted volume so admin content persists across restarts
ENV WRANGLER_HOME=/app/.wrangler

COPY --from=build /app /app

# Coolify injects PORT; default 3000
ENV PORT=3000
EXPOSE 3000

# Bind to 0.0.0.0 so Coolify's proxy can reach the container.
# Generate .dev.vars from Coolify environment variables first. wrangler dev reads
# .dev.vars and overrides any baked-in vars in wrangler.jsonc, so the Coolify
# ADMIN_PASSWORD (and ADMIN_COOKIE_SECURE) always win. Fallback in code keeps
# 'pandai-admin' when the env var is missing/short.
CMD ["sh", "-c", "printf 'ADMIN_PASSWORD=%s\\nADMIN_COOKIE_SECURE=%s\\n' \"${ADMIN_PASSWORD:-}\" \"${ADMIN_COOKIE_SECURE:-}\" > /app/.dev.vars && node /app/node_modules/.bin/wrangler dev --ip 0.0.0.0 --port ${PORT:-3000}"]