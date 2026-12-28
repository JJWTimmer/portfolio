import { ExperienceBand } from 'portfolio-jasper'

// Takes no props: it renders the employers from the site's own data.
// On the site it sits on the blueprint grid. Below 768px the zig-zag stacks.
export function Default() {
  return (
    <div className="blueprint-grid" style={{ backgroundColor: '#0f172a', padding: 24 }}>
      <ExperienceBand />
    </div>
  )
}
