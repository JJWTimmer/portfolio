/** Bullets marked with a short accent bar. `accent` is a Tailwind fill class, e.g. LAYERS.tech.bg. */
export default function BulletList({ items, accent = "bg-slate-400" }: { items: string[]; accent?: string }) {
  return (
    // Safari drops list semantics when list-style is none; the role restores them.
    <ul role="list" className="space-y-1 max-w-[75ch] leading-snug text-slate-300 text-pretty">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className={`mt-[10px] h-[3px] w-3 shrink-0 forced-colors:bg-[CanvasText] ${accent}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
