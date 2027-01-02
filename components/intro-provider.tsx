'use client'

import { createContext, use, useCallback, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { prefersStill } from '@/lib/motion'

/** idle: nothing playing. fly: cards are in the air. type: the text is wiping in. */
export type Phase = 'idle' | 'fly' | 'type'

type Intro = {
  phase: Phase
  setPhase: (phase: Phase) => void
  /** Goes up each time the intro is asked for, which restarts it. */
  run: number
  /** True when a replay was asked for from another page and hasn't started yet. */
  requested: RefObject<boolean>
  replay: () => void
}

const IntroContext = createContext<Intro | null>(null)

export function useIntro() {
  const intro = use(IntroContext)
  if (!intro) throw new Error('useIntro must be used inside IntroProvider')
  return intro
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [run, setRun] = useState(0)
  const requested = useRef(false)
  const router = useRouter()
  const pathname = usePathname()

  const replay = useCallback(() => {
    if (!prefersStill()) requested.current = true
    if (pathname === '/') setRun((n) => n + 1)
    else router.push('/')
  }, [pathname, router])

  const value = useMemo(() => ({ phase, setPhase, run, requested, replay }), [phase, run, replay])
  return <IntroContext value={value}>{children}</IntroContext>
}
