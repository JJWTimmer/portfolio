import { LAYERS } from "@/lib/data"

export default function TerminalFrame({
  prompt,
  children,
  className = "",
}: {
  prompt: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`border border-slate-800 rounded-md overflow-hidden bg-slate-950 ${className}`}>
      <div className="flex items-center gap-3 px-4 py-3 bg-slate-900 border-b border-slate-800">
        <div className="flex shrink-0 gap-[7px]">
          <span className={`w-2.5 h-2.5 rounded-full ${LAYERS.tech.bg}`} />
          <span className={`w-2.5 h-2.5 rounded-full ${LAYERS.platform.bg}`} />
          <span className={`w-2.5 h-2.5 rounded-full ${LAYERS.skill.bg}`} />
        </div>
        <span className="font-mono-geist text-xs tracking-wide text-slate-400 [overflow-wrap:anywhere]">{prompt}</span>
      </div>
      {children}
    </div>
  )
}
