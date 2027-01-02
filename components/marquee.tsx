/** Two copies of the list, so the loop has no seam. */
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee">
      <div className="belt">
        <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
        <ul className="copy-list" aria-hidden="true">{items.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  )
}
