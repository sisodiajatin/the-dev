import type { Metadata } from 'next'
import { CopyEmail } from '@/components/copy-email'
import { Intro } from '@/components/intro'
import { Lines } from '@/components/lines'
import { Marquee } from '@/components/marquee'
import { LinkRows, Section } from '@/components/section'
import { WorkList } from '@/components/work-list'
import { projects } from '@/content/projects'
import { bio, contact, dossier, experience, site, stack, writing } from '@/content/site'

const rows = projects.map(({ slug, title, cards }) => ({ slug, title, cards }))

export const metadata: Metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': '/rss' } },
}

// Tells search engines who the site is about.
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  sameAs: contact.links.filter(({ title }) => title === 'GitHub' || title === 'LinkedIn').map(({ href }) => href),
  knowsAbout: Object.values(dossier.skills).flat(),
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Intro />
      <main className="column home" id="content" tabIndex={-1}>
        <header>
          {bio.map((text, i) => <Lines key={text} as={i ? 'p' : 'h1'}>{text}</Lines>)}
        </header>

        <Section id="stack" title="Building with">
          <Marquee items={stack} />
        </Section>

        <Section id="work" title="Selected work">
          <WorkList projects={rows} />
        </Section>

        <Section id="writing" title="Writing">
          <LinkRows items={writing} />
        </Section>

        <Section id="experience" title="Experience">
          <ul className="rows plain">
            {experience.map(({ role, years }) => (
              <li key={role}><span data-line="">{role}</span><span data-line="">{years}</span></li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <p data-line="">{contact.lead} <CopyEmail email={site.email} /></p>
          <LinkRows items={contact.links} />
        </Section>
      </main>
    </>
  )
}
