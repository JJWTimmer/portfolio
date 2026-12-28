"use client"

import { useState } from "react"
import { Pause, Play } from "lucide-react"

/** Decorative strip. Hidden from assistive tech: StackIndex lists the same skills with years and level. */
export default function Ticker({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false)
  const doubled = [...items, ...items]
  const Icon = paused ? Play : Pause
  return (
    <div className="flex border-y border-slate-800 bg-slate-950">
      <div className="flex-1 min-w-0 overflow-hidden py-3.5" aria-hidden="true">
        <div className="ticker-track flex w-max" style={paused ? { animationPlayState: "paused" } : undefined}>
          {doubled.map((label, i) => (
            <span
              key={i}
              className="font-mono-geist text-xs tracking-[0.16em] uppercase text-slate-400 px-[22px] whitespace-nowrap"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play skills ticker" : "Pause skills ticker"}
        className="motion-reduce:hidden flex w-11 min-h-11 shrink-0 items-center justify-center border-l border-slate-800 text-slate-400 hover:text-white -outline-offset-4 transition-colors"
      >
        <Icon className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  )
}
