import type { ReactNode } from 'react'

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} data-line="">{title}</h2>
      {children}
    </section>
  )
}

export function LinkRows({ items }: { items: { title: string; href: string }[] }) {
  return (
    <ul className="rows">
      {items.map(({ title, href }) => (
        <li key={href}><a href={href}><span data-line="">{title}</span></a></li>
      ))}
    </ul>
  )
}
