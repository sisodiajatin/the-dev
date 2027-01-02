'use client'

import { useEffect, useState } from 'react'
import { prefersStill } from '@/lib/motion'
import { useIntro } from './intro-provider'

const FAKES = [
  'italic 15px Georgia, serif',
  '15px "Courier New", monospace',
  'italic 700 14px "Times New Roman", serif',
  '14px "Comic Sans MS", "Marker Felt", cursive',
  '700 14px Georgia, serif',
]

/** One letter is always set in the wrong typeface. Each shuffle picks a new one. */
export function Forged({ word, shuffles }: { word: string; shuffles: number }) {
  const { phase } = useIntro()
  const letters = [...word]
  const [fonts, setFonts] = useState<(string | undefined)[]>(() => letters.map((_, i) => (i === 4 ? FAKES[0] : undefined)))

  useEffect(() => {
    if (!shuffles || phase !== 'idle' || prefersStill()) return
    let round = 0
    const id = setInterval(() => {
      if (++round < 4) {
        setFonts((now) => now.map((_, i) => ((i + round) % 2 ? FAKES[(i * 3 + round) % FAKES.length] : undefined)))
        return
      }
      clearInterval(id)
      setFonts((now) => {
        const fake = Math.floor(Math.random() * now.length)
        return now.map((_, i) => (i === fake ? FAKES[Math.floor(Math.random() * 3)] : undefined))
      })
    }, 75)
    return () => clearInterval(id)
  }, [shuffles, phase])

  // The hidden letter keeps the width steady while the visible one changes font on top of it.
  return (
    <span className="forged">
      {letters.map((letter, i) => (
        <i key={i}><s>{letter}</s><b style={{ font: fonts[i] }}>{letter}</b></i>
      ))}
    </span>
  )
}
