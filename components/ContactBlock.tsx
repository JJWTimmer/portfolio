import ObfuscatedEmail from "./ObfuscatedEmail"
import SectionLabel from "./SectionLabel"

export default function ContactBlock({ emailEncoded }: { emailEncoded: string }) {
  return (
    <section id="contact" className="container mx-auto px-6 py-20 flex flex-col gap-5">
      <SectionLabel index="07" title="Contact" accent="text-sky-400" />
      <span className="font-mono-geist text-xs tracking-[0.18em] text-slate-400">
        $ mail -s &quot;hello&quot;
      </span>
      <ObfuscatedEmail
        encoded={emailEncoded}
        className="py-2 -my-2 font-mono-geist text-[clamp(1.25rem,7.2vw,1.875rem)] sm:text-5xl font-medium tracking-tight text-white hover:text-sky-400 no-underline leading-tight break-words transition-colors"
      />
      <div className="h-[3px] w-full flex">
        <div className="flex-1 bg-amber-400" />
        <div className="flex-1 bg-sky-400" />
        <div className="flex-1 bg-emerald-400" />
      </div>
    </section>
  )
}
