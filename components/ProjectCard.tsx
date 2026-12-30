import Card from "@/components/Card"
import Badge from "@/components/Badge"
import BulletList from "@/components/BulletList"
import { LAYERS } from "@/lib/data"

export default function ProjectCard({
  title,
  company,
  period,
  description,
  bullets,
  tech,
}: {
  title: string
  company: string
  period: string
  description: string
  bullets: string[]
  tech: string[]
}) {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-bold text-white text-balance mb-1">{title}</h3>
      <p className="text-sm text-slate-300 mb-3">
        {company} · {period}
      </p>
      <p className="max-w-[70ch] text-slate-300 text-pretty mb-3">{description}</p>
      <BulletList items={bullets} accent={LAYERS.platform.bg} />
      <div className="flex flex-wrap gap-2 mt-4">
        {tech.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
    </Card>
  )
}
