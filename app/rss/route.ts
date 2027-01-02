import { site, writing } from '@/content/site'

export const dynamic = 'force-static'

const entities: Record<string, string> = { '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }
const escapeXml = (text: string) => text.replace(/[<>&'"]/g, (c) => entities[c])
const pubDate = (date: string) => new Date(date).toUTCString()

export function GET() {
  const items = writing.map(
    ({ fullTitle, href, summary, date }) => `
    <item>
      <title>${escapeXml(fullTitle)}</title>
      <link>${escapeXml(href)}</link>
      <guid isPermaLink="true">${escapeXml(href)}</guid>
      <description>${escapeXml(summary)}</description>
      <pubDate>${pubDate(date)}</pubDate>
    </item>`,
  )
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Writing by ${escapeXml(site.name)}</title>
    <link>${site.url}</link>
    <atom:link href="${site.url}/rss" rel="self" type="application/rss+xml" />
    <language>en-us</language>
    <lastBuildDate>${pubDate(writing[0].date)}</lastBuildDate>
    <description>Notes and build logs by ${escapeXml(site.name)}, software engineer.</description>${items.join('')}
  </channel>
</rss>
`
  return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
