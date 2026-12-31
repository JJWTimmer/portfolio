import { LAYERS } from "@/lib/data"
import ObfuscatedEmail from "./ObfuscatedEmail"
import SectionLabel from "./SectionLabel"

export default function ContactBlock({ emailEncoded }: { emailEncoded: string }) {
  return (
    <section id="contact" className="container mx-auto px-6 py-20 flex flex-col gap-5">
      <SectionLabel index="07" title="Contact" accent={LAYERS.platform.text} />
      <span className="font-mono-geist text-xs tracking-[0.18em] text-slate-400">
        $ mail -s &quot;hello&quot;
      </span>
      <ObfuscatedEmail
        encoded={emailEncoded}
        className="py-2.5 -my-2.5 font-mono-geist text-[clamp(1.25rem,6.3vw,3rem)] font-medium tracking-tight text-white hover:text-sky-400 no-underline leading-tight break-words transition-colors"
      />
      <div className="h-[3px] w-full flex">
        <div className={`flex-1 ${LAYERS.tech.bg}`} />
        <div className={`flex-1 ${LAYERS.platform.bg}`} />
        <div className={`flex-1 ${LAYERS.skill.bg}`} />
      </div>
    </section>
  )
}
