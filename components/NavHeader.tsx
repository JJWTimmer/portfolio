"use client"

import { useRef, useState } from "react"

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#resume", label: "Timeline" },
  { href: "#education", label: "Education" },
  { href: "#interests", label: "Activities" },
  { href: "#contact", label: "Contact" },
]

export default function NavHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  function closeOnEscape(event: React.KeyboardEvent) {
    if (event.key !== "Escape" || !isMenuOpen) return
    setIsMenuOpen(false)
    menuButton.current?.focus()
  }

  return (
    <header onKeyDown={closeOnEscape} className="fixed top-0 left-0 right-0 bg-slate-900/90 backdrop-blur shadow-md z-50">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex justify-between items-center gap-4">
          <a href="#about" className="py-2 -my-2 text-lg sm:text-2xl font-bold text-white lg:whitespace-nowrap lg:shrink-0 hover:text-amber-400 transition-colors">
            Jasper Timmer MSc
          </a>

          <div className="hidden lg:flex flex-wrap justify-end -mr-2">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="px-2 py-2.5 -my-1.5 text-slate-300 hover:text-white">
                {link.label}
              </a>
            ))}
          </div>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="lg:hidden p-2.5 -m-2.5 text-slate-300 hover:text-white"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {isMenuOpen && (
          <div className="lg:hidden grid sm:grid-cols-2 gap-x-2 -mx-2 mt-3 max-h-[calc(100dvh-5rem)] overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="px-2 py-2.5 -outline-offset-2 text-slate-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
