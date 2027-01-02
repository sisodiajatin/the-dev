'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { useIntro } from './intro-provider'

/** Finds where the browser wrapped the text, so each rendered line can wipe in by itself. */
function measure(el: HTMLElement) {
  const node = el.firstChild
  if (!(node instanceof Text)) return null
  const range = document.createRange()
  const lines: string[] = []
  let top = -Infinity
  for (const { 0: word, index } of node.data.matchAll(/\S+/g)) {
    range.setStart(node, index)
    range.setEnd(node, index + word.length)
    const y = range.getBoundingClientRect().top
    if (Math.abs(y - top) > 4) {
      lines.push(word)
      top = y
    } else lines[lines.length - 1] += ` ${word}`
  }
  return lines
}

export function Lines({ as: Tag = 'p', children }: { as?: 'p' | 'h1'; children: string }) {
  const { phase } = useIntro()
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null)
  const [lines, setLines] = useState<string[] | null>(null)

  useLayoutEffect(() => {
    if (phase === 'fly' && ref.current) setLines(measure(ref.current))
    if (phase === 'idle') setLines(null)
  }, [phase])

  if (!lines) return <Tag ref={ref} data-line="">{children}</Tag>
  return (
    <Tag className="split">
      {lines.map((line) => <span key={line} data-line="">{line}</span>)}
    </Tag>
  )
}
