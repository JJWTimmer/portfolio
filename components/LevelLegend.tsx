import { LEVELS } from "@/lib/data"
import LevelSegments from "./LevelSegments"

const ENTRIES: { label: string; level: keyof typeof LEVELS }[] = [
  { label: "Expert", level: "Expert" },
  { label: "Advanced", level: "Advanced" },
  { label: "Intermediate", level: "Intermediate" },
  { label: "In use", level: "inUse" },
]

export default function LevelLegend() {
  return (
    <div className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2 sm:grid-rows-2 sm:grid-flow-col rounded border border-slate-800 bg-slate-900/60 px-[18px] py-4 mb-6">
      {ENTRIES.map((e) => (
        <div key={e.label} className="flex items-start gap-3">
          <span className="pt-[5px] shrink-0">
            <LevelSegments level={e.level} bg="bg-slate-400" />
          </span>
          <span className="font-mono-geist text-xs leading-relaxed text-slate-400 text-pretty">
            <span className="text-slate-200 tracking-[0.12em] uppercase">{e.label}</span>
            <br />
            {LEVELS[e.level].definition}
          </span>
        </div>
      ))}
    </div>
  )
}
