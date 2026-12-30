import { ArrowDown } from "lucide-react"

/** Static strip that names current and earlier clients. A period ending in "Present" counts as current. */
export default function ClientLine({ projects }: { projects: { client: string; period: string }[] }) {
  const isCurrent = (p: { period: string }) => p.period.endsWith("Present")
  const groups = [
    { label: "Now", clients: projects.filter(isCurrent) },
    { label: "Before", clients: projects.filter((p) => !isCurrent(p)) },
  ].filter((g) => g.clients.length > 0)
  return (
    <div className="border-y border-slate-800 bg-slate-950">
      <div className="container mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-x-8">
        <dl className="flex flex-wrap gap-x-8 gap-y-2 py-2">
          {groups.map((g) => (
            <div key={g.label} className="flex items-baseline gap-3">
              <dt className="font-mono-geist text-xs tracking-[0.16em] uppercase text-slate-400">{g.label}</dt>
              <dd className="font-medium text-white">{g.clients.map((p) => p.client).join(", ")}</dd>
            </div>
          ))}
        </dl>
        <a
          href="#projects"
          className="inline-flex items-center gap-2 py-3.5 font-mono-geist text-xs tracking-wide text-slate-400 hover:text-sky-400 transition-colors"
        >
          see projects
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
