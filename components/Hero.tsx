import Image from "next/image"
import ObfuscatedEmail from "./ObfuscatedEmail"
import SocialLinks from "./SocialLinks"
import TerminalFrame from "./TerminalFrame"
import { LAYERS, profile } from "@/lib/data"

export default function Hero({ emailEncoded }: { emailEncoded: string }) {
  return (
    <section id="about" className="container mx-auto px-6 pt-28 pb-14">
      <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_300px] items-start">
        <div>
          <span className={`font-mono-geist text-xs tracking-[0.18em] ${LAYERS.tech.text}`}>
            {profile.role}
          </span>
          <h1 className="mt-4 text-[min(2.25rem,11.25vw)] leading-[1.11] sm:text-5xl font-bold text-white tracking-tight text-balance">
            {profile.headline}
          </h1>
          <p className="mt-4 font-mono-geist text-sm text-slate-400">
            {profile.location}
            {/* Own line on phones, so the page does not move when the email is decoded. */}
            <span className="hidden sm:inline"> · </span>
            <br className="sm:hidden" />
            <ObfuscatedEmail
              encoded={emailEncoded}
              className="py-3.5 text-sky-400 hover:text-sky-300 underline underline-offset-4 transition-colors"
            />
          </p>
          {profile.bio.map((paragraph, i) => (
            <p key={i} className={`text-lg text-slate-300 max-w-[62ch] text-pretty ${i === 0 ? "mt-6" : "mt-4"}`}>
              {paragraph}
            </p>
          ))}
          <div className="mt-7">
            <SocialLinks
              github={profile.socials.github}
              gitlab={profile.socials.gitlab}
              bitbucket={profile.socials.bitbucket}
              linkedin={profile.socials.linkedin}
              emailEncoded={emailEncoded}
            />
          </div>
        </div>

        <div className="w-full max-w-[300px] justify-self-start md:justify-self-end">
          <TerminalFrame prompt="./portrait.jpg">
            <Image
              src="/img/jasper.webp"
              alt={profile.name}
              width={300}
              height={380}
              priority
              className="w-full h-[380px] object-cover grayscale sepia-[70%] saturate-[2.2] contrast-[1.1]"
            />
          </TerminalFrame>
        </div>
      </div>
    </section>
  )
}
