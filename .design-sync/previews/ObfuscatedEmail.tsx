import { ObfuscatedEmail } from 'portfolio-jasper'

const wrap = { background: '#0f172a', padding: 24 } as const

// encoded is base64: btoa("hello@example.com")
export function Inline() {
  return (
    <p style={wrap} className="font-mono-geist text-sm text-slate-500">
      Zwolle, Netherlands ·{' '}
      <ObfuscatedEmail
        encoded="aGVsbG9AZXhhbXBsZS5jb20="
        className="text-slate-500 hover:text-sky-400 no-underline transition-colors"
      />
    </p>
  )
}

export function Display() {
  return (
    <div style={wrap}>
      <ObfuscatedEmail
        encoded="aGVsbG9AZXhhbXBsZS5jb20="
        className="font-mono-geist text-3xl font-medium tracking-tight text-white hover:text-sky-400 no-underline"
      />
    </div>
  )
}

// What visitors see before the address is decoded, or without JavaScript.
export function Placeholder() {
  return (
    <div style={wrap}>
      <ObfuscatedEmail encoded="" className="font-mono-geist text-sm text-slate-500" />
    </div>
  )
}
