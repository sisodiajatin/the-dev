import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Fragment } from 'react'
import { projects } from '@/content/projects'

type Props = { params: Promise<{ slug: string }> }

// Every project is built ahead of time; anything else is a 404.
export const dynamicParams = false
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: 'article', title: project.title, description: project.summary, url: `/work/${slug}`, images: `/og/${slug}.jpg` },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <main className="case" id="content" tabIndex={-1}>
      <div className="column">
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <dl>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          <div><dt>Stack</dt><dd>{project.stack.join(', ')}</dd></div>
          <div>
            <dt>Links</dt>
            <dd>{project.links.map(({ label, href }, i) => <Fragment key={href}>{i > 0 && ', '}<a href={href}>{label}</a></Fragment>)}</dd>
          </div>
        </dl>
      </div>

      {project.story.map((part, i) =>
        'src' in part ? (
          <figure key={part.src}>
            <Image src={part.src} width={part.width} height={part.height} alt={part.alt} priority={i === 0} sizes="(max-width: 912px) 100vw, 880px" />
            {part.caption && <figcaption>{part.caption}</figcaption>}
          </figure>
        ) : (
          <section className="column" key={part.heading}>
            <h2>{part.heading}</h2>
            {part.body.map((text) => <p key={text}>{text}</p>)}
          </section>
        ),
      )}

      <p className="column next"><span>Next</span> <Link href={`/work/${next.slug}`}>{next.title}</Link></p>
    </main>
  )
}
