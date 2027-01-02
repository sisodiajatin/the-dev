'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useIntro } from './intro-provider'
import { ThemeSwitch } from './theme-switch'

export function Nav() {
  const { replay } = useIntro()
  const pathname = usePathname()
  const router = useRouter()
  const cameFromHome = useRef(false)
  const previous = useRef(pathname)

  useEffect(() => {
    if (previous.current !== pathname) cameFromHome.current = previous.current === '/'
    previous.current = pathname
  }, [pathname])

  return (
    <nav className="column nav" aria-label="Main">
      <button className="mark" type="button" onClick={replay} aria-label="Replay the intro" title="Replay the intro">
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle className="moon" cx="17" cy="10" r="3" fill="currentColor" stroke="var(--bg)" strokeWidth="1.6" />
        </svg>
      </button>
      {pathname !== '/' && (
        <Link
          className="back"
          href="/"
          onClick={(e) => {
            // Going back in history returns to the same scroll position.
            if (!cameFromHome.current || e.metaKey || e.ctrlKey || e.shiftKey) return
            e.preventDefault()
            router.back()
          }}
        >
          Back
        </Link>
      )}
      <ThemeSwitch />
    </nav>
  )
}
