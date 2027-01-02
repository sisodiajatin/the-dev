import type { NextConfig } from 'next'

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Stops this site being framed by others.
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  // Only capabilities the site genuinely never uses.
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  // Addresses from the previous version of the site, so links already out there keep working.
  async redirects() {
    return [
      { source: '/projects', destination: '/', permanent: true },
      { source: '/projects/:slug', destination: '/work/:slug', permanent: true },
      { source: '/blog/:path*', destination: '/#writing', permanent: false },
      { source: '/og', destination: '/og/home.jpg', permanent: true },
    ]
  },
}

export default nextConfig
