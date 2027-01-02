import { GoogleAnalytics } from '@next/third-parties/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import { IntroProvider } from '@/components/intro-provider'
import { Nav } from '@/components/nav'
import { site } from '@/content/site'
import './globals.css'

const inter = localFont({ src: './fonts/inter.woff2', weight: '100 900', variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s – ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, images: '/og/home.jpg' },
  twitter: { card: 'summary_large_image' },
}

// Runs before first paint: restores the theme, and hides the home page only if the intro is going to play.
// A link to a section, like /#writing, goes straight there.
// If the JavaScript never arrives, the page shows itself after six seconds.
const beforePaint = `(() => {
  const root = document.documentElement
  try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t } catch {}
  if (location.pathname !== '/' || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.dataset.intro = 'wait'
  setTimeout(() => { if (root.dataset.intro === 'wait') delete root.dataset.intro }, 6000)
})()`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
        <a className="skip" href="#content">Skip to content</a>
        <IntroProvider>
          <div className="page">
            <Nav />
            {children}
            <footer className="column">
              <span data-line="">© {new Date().getFullYear()} {site.name}</span>
              <span data-line="">Layout after <a href="https://www.jackhillery.com/">Jack Hillery</a></span>
            </footer>
          </div>
        </IntroProvider>
        <Analytics />
        <SpeedInsights />
        {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID} />
        )}
      </body>
    </html>
  )
}
