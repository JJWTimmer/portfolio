import { employers, LAYERS } from "@/lib/data"
import JobEntry from "./JobEntry"

const ACCENTS = [LAYERS.skill, LAYERS.tech, LAYERS.platform]

function startYear(period: string) {
  const m = period.match(/\b(19|20)\d{2}\b/)
  return m ? m[0] : ""
}

/** Zig-zag band: year stroke numeral alternates sides, rule follows it. */
export default function ExperienceBand() {
  return (
    <div className="flex flex-col gap-11">
      {employers.map((job, i) => {
        const accent = ACCENTS[i % ACCENTS.length]
        const left = i % 2 === 0
        const year = (
          <div
            className={`font-mono-geist text-[60px] leading-[0.9] font-medium tracking-tighter ${accent.text} opacity-90 ${left ? "md:text-right" : ""}`}
            style={{ color: "transparent", WebkitTextStroke: "1px currentColor" }}
            aria-hidden="true"
          >
            <span className={accent.text}>{startYear(job.period)}</span>
          </div>
        )
        const entry = (
          <div className={left ? `md:border-l-2 md:pl-6 ${accent.border}` : `md:border-r-2 md:pr-6 ${accent.border}`}>
            <JobEntry
              role={job.role}
              company={job.company}
              period={job.period}
              location={job.location}
              bullets={job.bullets}
              stack={job.stack}
              accent={accent.bg}
            />
          </div>
        )
        return (
          <div
            key={`${job.company}-${job.period}`}
            className={`grid gap-x-7 gap-y-3 items-start ${left ? "md:grid-cols-[minmax(132px,auto)_minmax(0,1fr)]" : "md:grid-cols-[minmax(0,1fr)_minmax(132px,auto)]"}`}
          >
            <div className={left ? "md:order-1" : "md:order-2"}>{year}</div>
            <div className={left ? "md:order-2" : "md:order-1"}>{entry}</div>
          </div>
        )
      })}
    </div>
  )
}
