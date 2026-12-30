import Card from "@/components/Card"
import ContactBlock from "@/components/ContactBlock"
import ExperienceBand from "@/components/ExperienceBand"
import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import NavHeader from "@/components/NavHeader"
import ProjectCard from "@/components/ProjectCard"
import SectionLabel from "@/components/SectionLabel"
import SkillTile from "@/components/SkillTile"
import StackIndex from "@/components/StackIndex"
import TerminalFrame from "@/components/TerminalFrame"
import Ticker from "@/components/Ticker"
import TimelineArchive from "@/components/TimelineArchive"
import { skills, projects, education, certifications, activities, EMAIL_ENCODED, LAYERS } from "@/lib/data"

export default function Portfolio() {
  const featured = skills.filter((s) => s.featured)
  const [lead, ...rest] = projects
  const watermarkText = lead.title.includes("—")
    ? lead.title.split("—")[1].trim().toUpperCase()
    : lead.company.toUpperCase()
  const promptSlug = (lead.title.includes("—") ? lead.title.split("—")[1].trim() : lead.company)
    .toLowerCase()
    .replace(/\s+/g, "-")

  return (
    <div className="min-h-screen bg-slate-900">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[60] focus:rounded focus:bg-sky-400 focus:px-4 focus:py-3 focus:text-slate-900"
      >
        Skip to content
      </a>
      <NavHeader />

      <main id="content">
        <Hero emailEncoded={EMAIL_ENCODED} />

        <Ticker items={skills.map((s) => s.name)} />

        <StackIndex />

        <div className="blueprint-grid">
          {/* Skills */}
          <section id="skills" className="container mx-auto px-6 pt-20 pb-14">
            <SectionLabel index="01" title="Skills" accent={LAYERS.tech.text} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-l border-slate-800">
              {featured.map((skill, i) => (
                <SkillTile key={skill.name} skill={skill} offset={i * 40} />
              ))}
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="relative overflow-hidden bg-slate-950 border-y border-slate-800 py-20">
            <div
              className="pointer-events-none select-none absolute left-1/2 top-8 -translate-x-1/2 w-[1600px] text-center font-mono-geist text-[168px] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_theme(colors.slate.800)]"
              aria-hidden="true"
            >
              {watermarkText}
            </div>

            <div className="relative container mx-auto px-6 max-w-5xl">
              <SectionLabel index="02" title="Projects" accent={LAYERS.platform.text} />
              <TerminalFrame prompt={`~/projects/${promptSlug} — 02 / featured`}>
                <div className="p-1">
                  <ProjectCard
                    title={lead.title}
                    company={lead.company}
                    period={lead.period}
                    description={lead.description}
                    bullets={lead.bullets}
                    tech={lead.tech}
                  />
                </div>
              </TerminalFrame>

              <div className="grid gap-8 md:grid-cols-2 mt-8">
                {rest.map((project) => (
                  <ProjectCard
                    key={project.title}
                    title={project.title}
                    company={project.company}
                    period={project.period}
                    description={project.description}
                    bullets={project.bullets}
                    tech={project.tech}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="container mx-auto px-6 pt-20 pb-10">
            <SectionLabel index="03" title="Experience" accent={LAYERS.skill.text} />
            <ExperienceBand />
          </section>

          {/* Career timeline archive */}
          <section id="resume" className="container mx-auto px-6 pt-10 pb-4">
            <TimelineArchive />
            <a
              href="https://cdn.knightlab.com/libs/timeline3/latest/embed/index.html?source=1F5lgbMGapUAlDsawPFXRKyjkCsq8SPttOux8bDDW3Aw&font=Default&lang=en-24hr&start_at_end=true&initial_zoom=2&height=650"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-3.5 -mb-3.5 font-mono-geist text-xs tracking-wide text-slate-400 hover:text-sky-400 no-underline transition-colors"
            >
              open timeline in new tab ↗
            </a>
          </section>

          {/* Education & certifications */}
          <section id="education" className="container mx-auto px-6 pt-20 pb-10">
            <SectionLabel index="05" title="Education &amp; certifications" accent={LAYERS.platform.text} />
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-mono-geist text-sm tracking-[0.16em] uppercase text-slate-400 mb-4">Education</h3>
                <div className="space-y-3">
                  {education.map((ed) => (
                    <Card key={`${ed.institution}-${ed.degree}`} className="p-4">
                      <p className="font-semibold text-white">{ed.degree}</p>
                      <p className="font-mono-geist text-xs text-slate-300 mt-1">
                        {ed.institution} · {ed.year}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-mono-geist text-sm tracking-[0.16em] uppercase text-slate-400 mb-4">Certifications</h3>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <Card key={`${cert.issuer}-${cert.name}`} className="p-4">
                      <p className="font-semibold text-white">{cert.name}</p>
                      <p className="font-mono-geist text-xs text-slate-300 mt-1">
                        {cert.issuer} · {cert.year}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Interests */}
          <section id="interests" className="container mx-auto px-6 pt-10 pb-10">
            <SectionLabel index="06" title="Activities" accent={LAYERS.tech.text} />
            <div className="grid gap-8 md:grid-cols-2">
              {activities.map((act) => (
                <Card key={act.title} className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{act.title}</h3>
                  <p className="font-mono-geist text-xs text-slate-300 mb-3">
                    {act.subtitle}
                  </p>
                  <p className="text-slate-300 text-pretty">
                    {act.description}
                  </p>
                </Card>
              ))}
            </div>
          </section>

          <ContactBlock emailEncoded={EMAIL_ENCODED} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
