import { useEffect, useRef } from 'react'
import { Hero } from 'portfolio-jasper'

// The portrait is hardcoded to /img/jasper.webp, which only the site serves.
// A neutral placeholder stands in for it here.
const PORTRAIT =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 380"><rect width="300" height="380" fill="#475569"/><circle cx="150" cy="150" r="58" fill="#94a3b8"/><path d="M40 380c0-80 50-130 110-130s110 50 110 130z" fill="#94a3b8"/></svg>',
  )

// emailEncoded is base64: btoa("hello@example.com")
export function Default() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const img = ref.current?.querySelector('img')
    if (img) img.src = PORTRAIT
  }, [])
  return (
    <div ref={ref} style={{ background: '#0f172a' }}>
      <Hero emailEncoded="aGVsbG9AZXhhbXBsZS5jb20=" />
    </div>
  )
}
