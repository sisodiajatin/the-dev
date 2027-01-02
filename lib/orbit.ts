import { clamp } from './motion'

const LAP_MS = 15000

type Card = {
  img: HTMLImageElement
  index: number
  count: number
  /** 0 is sitting in the row, 1 is out on the ring. */
  out: number
  goal: 0 | 1
  delay: number
  from: [number, number]
}

/**
 * Cards leave the hovered row, circle the text column, and return when the pointer leaves.
 * Writes the current angle to --orbit on <html>, which also turns the dot in the site mark.
 */
export function createOrbit(container: HTMLElement) {
  const sets = new Map<string, Card[]>()
  const live = new Set<Card>()
  const root = document.documentElement
  let active: string | null = null
  let angle = -Math.PI * 0.75
  let last = 0
  let raf = 0

  const load = (name: string, count: number) => {
    let set = sets.get(name)
    if (!set) {
      set = Array.from({ length: count }, (_, index) => {
        const img = new Image()
        img.src = `/cards/${name}-${index + 1}.webp`
        img.alt = ''
        img.className = 'card'
        return { img, index, count, out: 0, goal: 0, delay: 0, from: [0, 0] }
      })
      sets.set(name, set)
    }
    return set
  }

  const tick = (now: number) => {
    const dt = Math.min(now - last, 50)
    last = now
    angle += (dt / LAP_MS) * Math.PI * 2
    const vw = root.clientWidth
    const vh = innerHeight
    for (const c of live) {
      c.delay = Math.max(0, c.delay - dt)
      if (!c.delay) c.out += (c.goal - c.out) * (1 - Math.exp(-dt / (c.goal ? 120 : 70)))
      if (!c.goal && c.out < 0.02) {
        c.img.remove()
        c.out = 0
        live.delete(c)
        continue
      }
      const a = angle + (c.index / c.count) * Math.PI * 2
      const cos = Math.cos(a)
      const side = Math.abs(cos)
      // Squares off the ellipse, so cards cross the text quickly and spend their time at the sides.
      const ringX = vw / 2 + Math.sign(cos) * side ** 0.6 * vw * 0.385
      const ringY = vh / 2 + Math.sin(a) * vh * 0.455
      const x = c.from[0] + (ringX - c.from[0]) * c.out - c.img.offsetWidth / 2
      const y = c.from[1] + (ringY - c.from[1]) * c.out - c.img.offsetHeight / 2
      const size = (0.64 + 0.36 * side) * (0.35 + 0.65 * c.out)
      c.img.style.opacity = `${clamp(c.out * 1.6 - 0.2, 0, 1)}`
      c.img.style.transform = `translate(${x}px, ${y}px) rotate(${Math.sin(a * 2) * 7}deg) scale(${size})`
    }
    if (active) root.style.setProperty('--orbit', `${angle}rad`)
    raf = live.size ? requestAnimationFrame(tick) : 0
  }

  return {
    load,
    show(name: string, count: number, row: DOMRect) {
      if (active === name) return
      active = name
      for (const c of live) { c.goal = 0; c.delay = 0 }
      load(name, count).forEach((c, i) => {
        c.goal = 1
        c.delay = i * 32
        if (live.has(c)) return
        c.out = 0
        c.from = [row.left + row.width / 2, row.top + row.height / 2]
        live.add(c)
        container.append(c.img)
      })
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    },
    hide() {
      active = null
      for (const c of live) { c.goal = 0; c.delay = c.index * 12 }
    },
    destroy() {
      cancelAnimationFrame(raf)
      for (const c of live) c.img.remove()
      live.clear()
    },
  }
}
