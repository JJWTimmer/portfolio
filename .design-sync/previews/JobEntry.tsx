import { JobEntry } from 'portfolio-jasper'

export function CurrentRole() {
  return (
    <JobEntry
      role="Senior Software Engineer, Dojoo.io"
      company="Nederland Eet Groep B.V."
      period="March 2022 – Present"
      location="Zwolle"
      bullets={[
        'Guided the pivot of an internal IT team into an external consultancy, defining new ways of working and positioning.',
        'Mentored 3 engineers through the transition into a consultancy role — career growth, client communication, and technical leadership.',
        'Embedded in client teams as Tech Lead, Scrum Master, and DevOps engineer; coach client-side team leads on architecture decisions and debugging approaches.',
      ]}
    />
  )
}

export function StackHeavyRole() {
  return (
    <JobEntry
      role="Senior Java Backend Developer, Homie"
      company="Nederland Eet Groep B.V."
      period="October 2021 – Present"
      location="Zwolle"
      bullets={[
        'Owned the architectural roadmap for a live food-ordering platform: Java 8 → 17, Spring Boot 2 → 3, zero downtime.',
        'Designed and delivered new product features end-to-end: push notifications, Mollie payment integration, customer loyalty system.',
        'Made infra and stack decisions under real business constraints — kept the platform running through multiple environment migrations.',
      ]}
      stack={['Java 17', 'Spring Boot 3', 'PostgreSQL/PostGIS', 'GitLab CI', 'Docker', 'AWS', 'Ubuntu']}
      accent="bg-amber-400"
    />
  )
}
