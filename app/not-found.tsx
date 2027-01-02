import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="case" id="content" tabIndex={-1}>
      <div className="column">
        <h1>This page doesn’t exist</h1>
        <p>The link may be old or mistyped. <Link href="/">Go to the home page</Link></p>
      </div>
    </main>
  )
}
