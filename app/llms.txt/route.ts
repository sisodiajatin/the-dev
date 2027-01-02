import { projects } from '@/content/projects'
import { bio, contact, dossier, site, writing } from '@/content/site'

export const dynamic = 'force-static'

const section = (heading: string, lines: string[]) => `## ${heading}\n\n${lines.map((line) => `- ${line}`).join('\n')}`

/** A plain-text summary of the whole site, for search engines and AI tools. */
export function GET() {
  const text = [
    `# ${site.name}`,
    `> ${bio.join(' ')}`,
    section('Contact', [
      `Website: ${site.url}`,
      `Email: ${site.email}`,
      ...contact.links
        .filter(({ href }) => !href.startsWith('mailto:'))
        .map(({ title, href }) => `${title}: ${new URL(href, site.url)}`),
    ]),
    section('Experience', dossier.experience),
    section('Education', dossier.education),
    section('Technical skills', Object.entries(dossier.skills).map(([group, names]) => `${group}: ${names.join(', ')}`)),
    section('Projects', projects.map((p) => `${p.title} (${p.year}): ${p.summary} Stack: ${p.stack.join(', ')}. ${site.url}/work/${p.slug}`)),
    section('Writing', writing.map((w) => `${w.fullTitle} (${w.date.slice(0, 10)}, on dev.to): ${w.summary} ${w.href}`)),
  ].join('\n\n')
  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
