import { BulletList } from 'portfolio-jasper'

const items = [
  'Owned the architectural roadmap for a live food-ordering platform: Java 8 → 17, Spring Boot 2 → 3, zero downtime.',
  'Designed and delivered new product features end-to-end: push notifications, Mollie payment integration, customer loyalty system.',
  'Guided the team in automating deployment of a high-availability MarkLogic cluster with Ansible.',
]
const wrap = { background: '#0f172a', padding: 24 } as const

export function Default() {
  return (
    <div style={wrap}>
      <BulletList items={items} />
    </div>
  )
}

export function LayerAccent() {
  return (
    <div style={wrap}>
      <BulletList items={items} accent="bg-emerald-400" />
    </div>
  )
}
