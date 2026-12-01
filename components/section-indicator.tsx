"use client"

import { useEffect, useRef, useState } from "react"

const SECTIONS = [
  { id: "hero",         label: "Home" },
  { id: "projects",     label: "Work" },
  { id: "about",        label: "About" },
  { id: "skills",       label: "Skills" },
  { id: "experience",   label: "Journey" },
  { id: "credentials",  label: "Credentials" },
  { id: "contact",      label: "Contact" },
]

export function SectionIndicator() {
  const [active, setActive] = useState("Home")
  const prevActive = useRef("Home")

  useEffect(() => {
    function onScroll() {
      const scrollY = window.scrollY + window.innerHeight * 0.35

      // Walk sections bottom-up and find the first whose top is above our probe point
      let current = SECTIONS[0].label
      for (const { id, label } of SECTIONS) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top + window.scrollY <= scrollY) {
          current = label
        }
      }

      if (current !== prevActive.current) {
        prevActive.current = current
        setActive(current)
      }
    }

    // Run once on mount after a short delay so all ids are in DOM
    const t = setTimeout(onScroll, 100)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      clearTimeout(t)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <div
      className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 items-center gap-3 pointer-events-none select-none"
      aria-hidden="true"
    >
      <span
        key={active}
        className="text-[9px] uppercase tracking-[0.3em] text-white/35 [writing-mode:vertical-rl] rotate-180"
        style={{ animation: "sectionFadeIn 0.4s ease forwards" }}
      >
        {active}
      </span>
      <div className="w-6 h-px bg-white/15" />

      <style>{`
        @keyframes sectionFadeIn {
          from { opacity: 0; transform: rotate(180deg) translateX(-5px); }
          to   { opacity: 1; transform: rotate(180deg) translateX(0px); }
        }
      `}</style>
    </div>
  )
}
