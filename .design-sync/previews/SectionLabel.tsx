import { SectionLabel } from 'portfolio-jasper'

const wrap = { background: '#0f172a', padding: 24, display: 'flow-root' } as const

export function WithMeta() {
  return (
    <div style={wrap}>
      <SectionLabel index="01" title="Skills" accent="text-amber-400" meta="years in anger" />
    </div>
  )
}

export function Accents() {
  return (
    <div style={wrap}>
      <SectionLabel index="02" title="Projects" accent="text-sky-400" />
      <SectionLabel index="03" title="Experience" accent="text-emerald-400" />
      <SectionLabel index="06" title="Activities" accent="text-amber-400" />
    </div>
  )
}

export function DefaultAccent() {
  return (
    <div style={wrap}>
      <SectionLabel index="00" title="Stack index" />
    </div>
  )
}
