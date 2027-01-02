import { clamp, wait } from './motion'

const FLY_MS = 1500 // one card, from edge to edge
const GAP_MS = 105 // between one card and the next

// The path as fractions of the screen: in from the top right, under the middle,
// back up over itself, then out of the bottom.
const PATH = [
  [1.24, -0.34], [1.06, -0.1], [0.82, 0.36], [0.55, 0.8], [0.35, 0.68], [0.35, 0.33],
  [0.52, 0.19], [0.655, 0.42], [0.64, 0.85], [0.58, 1.35], [0.56, 1.6],
] as const

const spline = (a: number, b: number, c: number, d: number, t: number) =>
  0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3)

/** Samples the curve once by distance, so a card's speed doesn't depend on how the points are spaced. */
function samplePath(vw: number, vh: number) {
  const portrait = vw < vh * 0.8
  const pts = PATH.map(([x, y]) => [(portrait ? 0.5 + (x - 0.5) * 1.5 : x) * vw, y * vh])
  const samples: { x: number; y: number; len: number }[] = []
  let len = 0
  for (let i = 0; i < pts.length - 3; i++) {
    const [a, b, c, d] = pts.slice(i, i + 4)
    for (let k = 0; k < 40; k++) {
      const x = spline(a[0], b[0], c[0], d[0], k / 40)
      const y = spline(a[1], b[1], c[1], d[1], k / 40)
      const last = samples.at(-1)
      if (last) len += Math.hypot(x - last.x, y - last.y)
      samples.push({ x, y, len })
    }
  }
  return (at: number) => {
    const want = clamp(at, 0, 1) * len
    let lo = 0
    let hi = samples.length - 1
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1
      if (samples[mid].len < want) lo = mid
      else hi = mid
    }
    const a = samples[lo]
    const b = samples[hi]
    const f = (want - a.len) / (b.len - a.len || 1)
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, dx: b.x - a.x, dy: b.y - a.y }
  }
}

const SKIP_ON = ['pointerdown', 'keydown', 'wheel'] as const

/**
 * Flies the given images along the path. Resolves when the last one leaves the screen,
 * when the visitor skips with a click, key or scroll, or when the signal aborts.
 */
export async function flyCards(cards: { img: HTMLImageElement; width: number }[], signal: AbortSignal) {
  const vw = innerWidth
  const vh = innerHeight
  const at = samplePath(vw, vh)
  const base = clamp(Math.min(vw * 0.17, vh * 0.31), 96, 270)
  for (const { img, width } of cards) img.style.width = `${Math.round(base * width)}px`

  // Wait for the images so nothing pops in mid-flight, but never for longer than 3.5s.
  await Promise.race([Promise.all(cards.map(({ img }) => img.decode().catch(() => {}))), wait(3500, signal)])
  if (signal.aborted) return

  const flying = cards.map(({ img }, i) => ({
    img,
    w: img.offsetWidth,
    h: img.offsetHeight,
    tilt: (i % 2 ? 1 : -1) * (3 + ((i * 7) % 6)),
  }))

  await new Promise<void>((resolve) => {
    let start: number | undefined
    let stop = false
    const halt = () => { stop = true }
    for (const e of SKIP_ON) addEventListener(e, halt, { passive: true })
    signal.addEventListener('abort', halt, { once: true })

    const frame = (now: number) => {
      start ??= now
      let airborne = 0
      flying.forEach((c, i) => {
        const t = (now - start! - i * GAP_MS) / FLY_MS
        if (t < 1) airborne++
        if (t <= 0 || t >= 1) {
          c.img.style.visibility = 'hidden'
          return
        }
        const p = at(t + 0.035 * Math.sin(t * Math.PI * 2))
        const lean = (p.dx / (Math.hypot(p.dx, p.dy) || 1)) * -9
        const size = 0.74 + 0.3 * Math.sin(Math.PI * clamp(t * 1.15, 0, 1))
        c.img.style.visibility = 'visible'
        c.img.style.transform = `translate(${p.x - c.w / 2}px, ${p.y - c.h / 2}px) rotate(${c.tilt + lean}deg) scale(${size})`
      })
      if (airborne && !stop) return void requestAnimationFrame(frame)
      for (const c of flying) c.img.style.visibility = 'hidden'
      for (const e of SKIP_ON) removeEventListener(e, halt)
      resolve()
    }
    requestAnimationFrame(frame)
  })
}
