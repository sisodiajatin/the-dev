'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { Project } from '@/content/projects'
import { prefersStill } from '@/lib/motion'
import { createOrbit } from '@/lib/orbit'
import { Forged } from './forged'
import { useIntro } from './intro-provider'

type Row = Pick<Project, 'slug' | 'title' | 'cards'>

const canOrbit = () => matchMedia('(hover: hover) and (min-width: 860px)').matches && !prefersStill()

export function WorkList({ projects }: { projects: Row[] }) {
  const { phase } = useIntro()
  const container = useRef<HTMLDivElement>(null)
  const orbit = useRef<ReturnType<typeof createOrbit>>(null)
  const leaving = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [shuffles, setShuffles] = useState(0)

  useEffect(() => {
    const ring = createOrbit(container.current!)
    orbit.current = ring
    // Fetch the cards once the page has settled, so the first hover is instant.
    const warm = setTimeout(() => {
      if (canOrbit()) for (const { cards } of projects) ring.load(cards.name, cards.count)
    }, 4500)
    return () => {
      clearTimeout(warm)
      clearTimeout(leaving.current)
      ring.destroy()
    }
  }, [projects])

  useEffect(() => {
    if (phase === 'fly') orbit.current?.hide()
  }, [phase])

  const enter = ({ slug, cards }: Row, row: HTMLElement) => {
    clearTimeout(leaving.current)
    if (slug === 'forgery-lab') setShuffles((n) => n + 1)
    if (phase !== 'idle' || !canOrbit()) return
    orbit.current?.show(cards.name, cards.count, row.querySelector('span')!.getBoundingClientRect())
  }
  // A short grace period, so moving between rows doesn't flicker.
  const leave = () => { leaving.current = setTimeout(() => orbit.current?.hide(), 90) }

  return (
    <>
      <ul className="rows">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              aria-label={project.title}
              onPointerEnter={(e) => enter(project, e.currentTarget)}
              onPointerLeave={leave}
              onFocus={(e) => e.currentTarget.matches(':focus-visible') && enter(project, e.currentTarget)}
              onBlur={leave}
            >
              <span data-line="">
                {project.slug === 'forgery-lab' ? <><Forged word="Forgery" shuffles={shuffles} /> Lab</> : project.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="orbit" ref={container} aria-hidden="true" />
    </>
  )
}
