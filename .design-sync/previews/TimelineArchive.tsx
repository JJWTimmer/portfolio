import { TimelineArchive } from 'portfolio-jasper'

// The closed state. The button loads an external TimelineJS iframe in place.
export function Default() {
  return (
    <div style={{ background: '#0f172a', padding: 24 }}>
      <TimelineArchive />
    </div>
  )
}
