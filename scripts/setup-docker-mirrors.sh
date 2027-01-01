#!/usr/bin/env bash
# Configure Docker daemon registry mirrors on a Linux host.
# Priority: Arvan Cloud first, Liara second. Docker Hub is never used as a mirror.
# Run on the Coolify/Docker host (requires root or sudo).
set -euo pipefail

DAEMON_JSON="/etc/docker/daemon.json"
BACKUP="${DAEMON_JSON}.bak"

if [ -f "$DAEMON_JSON" ]; then
  cp "$DAEMON_JSON" "$BACKUP"
  echo "Backup saved to $BACKUP"
fi

cat > "$DAEMON_JSON" <<'EOF'
{
  "registry-mirrors": [
    "https://docker.arvancloud.ir",
    "https://docker-mirror.liara.ir"
  ]
}
EOF

echo "Wrote $DAEMON_JSON"
systemctl daemon-reload
systemctl restart docker
echo "Docker restarted. Verify with: docker info | grep -A3 'Registry Mirrors'"
