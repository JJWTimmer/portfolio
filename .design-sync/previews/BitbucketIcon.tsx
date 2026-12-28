import { BitbucketIcon } from 'portfolio-jasper'

export function Default() {
  return (
    <div style={{ background: '#0f172a', padding: 24, color: '#94a3b8' }}>
      <BitbucketIcon className="w-6 h-6" />
    </div>
  )
}

// Takes currentColor, so a text color class recolors it.
export function Accent() {
  return (
    <div style={{ background: '#0f172a', padding: 24, color: '#94a3b8' }}>
      <BitbucketIcon className="w-6 h-6 text-amber-400" />
    </div>
  )
}
