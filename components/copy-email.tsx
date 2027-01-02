'use client'

import { useEffect, useRef, useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const address = useRef<HTMLSpanElement>(null)
  const [status, setStatus] = useState<'idle' | 'copied' | 'selected'>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const id = setTimeout(() => setStatus('idle'), 1800)
    return () => clearTimeout(id)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      getSelection()?.selectAllChildren(address.current!)
      setStatus('selected')
    }
  }

  return (
    <span className="email">
      <span ref={address}>{email}</span>
      <button className="copy" type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round">
          {status === 'copied' ? (
            <path d="m2.8 7.6 2.8 2.8 5.8-6.6" />
          ) : (
            <>
              <rect x="4.6" y="4.6" width="7.4" height="7.4" rx="1.6" />
              <path d="M9.4 2.9a1.6 1.6 0 0 0-1.5-1H3.5a1.6 1.6 0 0 0-1.6 1.6v4.4a1.6 1.6 0 0 0 1 1.5" />
            </>
          )}
        </svg>
      </button>
      <span className="sr" role="status">
        {status === 'copied' && 'Email address copied'}
        {status === 'selected' && 'Email address selected. Press Ctrl+C or Command+C to copy.'}
      </span>
    </span>
  )
}
