export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

export const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Resolves after `ms`, or straight away if the signal aborts. */
export const wait = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve) => {
    if (signal?.aborted) return resolve()
    const id = setTimeout(resolve, ms)
    signal?.addEventListener('abort', () => { clearTimeout(id); resolve() }, { once: true })
  })
