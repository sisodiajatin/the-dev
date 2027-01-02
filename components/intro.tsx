'use client'

import { useLayoutEffect, useRef } from 'react'
import { introCards } from '@/content/projects'
import { flyCards } from '@/lib/flight'
import { clamp, wait } from '@/lib/motion'
import { useIntro } from './intro-provider'

const LINE_GAP_MS = 34

/** Gives every line on the page its own delay and duration, and returns how long the whole wipe takes. */
function scheduleLines() {
  let end = 0
  document.querySelectorAll<HTMLElement>('[data-line]').forEach((line, i) => {
    const delay = i * LINE_GAP_MS
    const time = clamp(line.offsetWidth * 1.15, 180, 520)
    const row = line.closest<HTMLElement>('.rows a')
    for (const el of row ? [line, row] : [line]) {
      el.style.setProperty('--delay', `${delay}ms`)
      el.style.setProperty('--time', `${time}ms`)
    }
    end = Math.max(end, delay + time)
  })
  return end
}

/**
 * The loading animation. <html data-intro> drives the CSS: the inline script in the layout sets it to
 * "wait" before first paint, and this moves it through "fly" and "type", then removes it.
 */
export function Intro() {
  const { setPhase, run, requested } = useIntro()
  const images = useRef<(HTMLImageElement | null)[]>([])

  useLayoutEffect(() => {
    const root = document.documentElement
    if (!requested.current && root.dataset.intro !== 'wait') return
    requested.current = false
    root.dataset.intro = 'wait'
    scrollTo(0, 0)

    const abort = new AbortController()
    const { signal } = abort
    const play = async () => {
      // Lines are measured while the cards fly, so the font has to be in first.
      await Promise.race([document.fonts.ready, wait(800, signal)])
      if (signal.aborted) return
      setPhase('fly')
      root.dataset.intro = 'fly'
      await flyCards(introCards.map(({ width }, i) => ({ img: images.current[i]!, width })), signal)
      if (signal.aborted) return
      const ms = scheduleLines()
      root.dataset.intro = 'type'
      setPhase('type')
      await wait(ms + 60, signal)
      if (signal.aborted) return
      delete root.dataset.intro
      setPhase('idle')
    }
    play()

    return () => {
      abort.abort()
      // Back to the start. If nothing picks it up again (React's double mount in dev does), show the page.
      root.dataset.intro = 'wait'
      setTimeout(() => {
        if (root.dataset.intro !== 'wait' || document.querySelector('.flight')) return
        delete root.dataset.intro
        setPhase('idle')
      })
    }
  }, [run, requested, setPhase])

  return (
    <div className="flight" aria-hidden="true">
      {introCards.map(({ src, cut }, i) => (
        // Plain <img>: these are already small, and decode() needs the element itself.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          ref={(el) => { images.current[i] = el }}
          src={src}
          alt=""
          className={cut ? 'cut' : 'card'}
          style={{ zIndex: introCards.length - i, visibility: 'hidden' }}
        />
      ))}
    </div>
  )
}
