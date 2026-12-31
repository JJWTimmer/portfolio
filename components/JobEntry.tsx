import Badge from "@/components/Badge"
import BulletList from "@/components/BulletList"
import Card from "@/components/Card"

export default function JobEntry({
  role,
  company,
  period,
  location,
  bullets,
  stack = [],
  accent,
}: {
  role: string
  company: string
  period: string
  location: string
  bullets: string[]
  stack?: string[]
  accent?: string
}) {
  return (
    <Card className="p-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
        <div>
          <h3 className="text-xl font-bold text-white">{role}</h3>
          <p className="text-slate-300 font-medium">{company}</p>
        </div>
        <p className="text-sm text-slate-300 mt-1 md:mt-0 md:text-right">
          {period}
          <br />
          {location}
        </p>
      </div>
      <BulletList items={bullets} accent={accent} />
      {stack.length > 0 ? (
        <div className="flex flex-wrap gap-2 mt-4">
          {stack.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>
      ) : null}
    </Card>
  )
}
