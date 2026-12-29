/** Deep merge saved content over the current defaults, so new fields always exist. */
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) {
    return (Array.isArray(saved) ? saved : base) as T
  }
  if (base && typeof base === 'object') {
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return base
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) }
    for (const key of Object.keys(base as Record<string, unknown>)) {
      out[key] = mergeContent((base as Record<string, unknown>)[key], (saved as Record<string, unknown>)[key])
    }
    return out as T
  }
  return (saved === undefined || saved === null ? base : saved) as T
}
