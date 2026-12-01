"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Github, Linkedin, Menu, X as XIcon } from "lucide-react"
import { MagnifierButton } from "@/components/magnifier"
import { getPersonalInfo } from "@/lib/data"

/* ── LeetCode icon ── */
function LeetCodeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  )
}

/* ── Glitch text ── */
const GLITCH_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789*#@!%^&/"
function useGlitchText(base: string, interval = 60) {
  const [text, setText] = useState(base)
  useEffect(() => {
    let iteration = 0
    const id = setInterval(() => {
      setText(base.split("").map((char, i) => {
        if (i < iteration) return base[i]
        return char === " " ? " " : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
      }).join(""))
      if (iteration >= base.length) clearInterval(id)
      iteration += 1
    }, interval)
    return () => clearInterval(id)
  }, [base, interval])
  return text
}

/* ── SVG Plant (desktop only, not rendered on mobile) ── */
export function GrowingPlant() {
  return (
    <>
      <style>{`
        @keyframes draw-stem { from{stroke-dashoffset:420} to{stroke-dashoffset:0} }
        .plant-stem { stroke-dasharray:420; stroke-dashoffset:420; animation:draw-stem 1.8s cubic-bezier(0.4,0,0.2,1) 0.3s forwards }
        @keyframes draw-leaf-l { from{stroke-dashoffset:180} to{stroke-dashoffset:0} }
        .plant-leaf-l { stroke-dasharray:180; stroke-dashoffset:180; animation:draw-leaf-l 1.2s cubic-bezier(0.4,0,0.2,1) 1.8s forwards }
        @keyframes draw-leaf-r { from{stroke-dashoffset:160} to{stroke-dashoffset:0} }
        .plant-leaf-r { stroke-dasharray:160; stroke-dashoffset:160; animation:draw-leaf-r 1.1s cubic-bezier(0.4,0,0.2,1) 2.4s forwards }
        @keyframes draw-leaf-s { from{stroke-dashoffset:120} to{stroke-dashoffset:0} }
        .plant-leaf-s { stroke-dasharray:120; stroke-dashoffset:120; animation:draw-leaf-s 0.9s cubic-bezier(0.4,0,0.2,1) 2.9s forwards }
        @keyframes draw-petal-1 { from{stroke-dashoffset:140} to{stroke-dashoffset:0} }
        .plant-petal-1 { stroke-dasharray:140; stroke-dashoffset:140; animation:draw-petal-1 1s cubic-bezier(0.4,0,0.2,1) 3.5s forwards }
        @keyframes draw-petal-2 { from{stroke-dashoffset:140} to{stroke-dashoffset:0} }
        .plant-petal-2 { stroke-dasharray:140; stroke-dashoffset:140; animation:draw-petal-2 1s cubic-bezier(0.4,0,0.2,1) 3.8s forwards }
        @keyframes draw-petal-3 { from{stroke-dashoffset:140} to{stroke-dashoffset:0} }
        .plant-petal-3 { stroke-dasharray:140; stroke-dashoffset:140; animation:draw-petal-3 1s cubic-bezier(0.4,0,0.2,1) 4.1s forwards }
        @keyframes draw-petal-4 { from{stroke-dashoffset:140} to{stroke-dashoffset:0} }
        .plant-petal-4 { stroke-dasharray:140; stroke-dashoffset:140; animation:draw-petal-4 1s cubic-bezier(0.4,0,0.2,1) 4.4s forwards }
        @keyframes draw-petal-5 { from{stroke-dashoffset:140} to{stroke-dashoffset:0} }
        .plant-petal-5 { stroke-dasharray:140; stroke-dashoffset:140; animation:draw-petal-5 1s cubic-bezier(0.4,0,0.2,1) 4.7s forwards }
        @keyframes draw-center { from{stroke-dashoffset:100;opacity:0} to{stroke-dashoffset:0;opacity:1} }
        .plant-center { stroke-dasharray:100; stroke-dashoffset:100; opacity:0; animation:draw-center 0.8s ease-out 5.3s forwards }
        @keyframes draw-tendril { from{stroke-dashoffset:80} to{stroke-dashoffset:0} }
        .plant-tendril-1 { stroke-dasharray:80; stroke-dashoffset:80; animation:draw-tendril 0.7s ease-out 5.0s forwards }
        .plant-tendril-2 { stroke-dasharray:80; stroke-dashoffset:80; animation:draw-tendril 0.7s ease-out 5.2s forwards }
        @keyframes draw-ground { from{stroke-dashoffset:200} to{stroke-dashoffset:0} }
        .plant-ground { stroke-dasharray:200; stroke-dashoffset:200; animation:draw-ground 1s ease-out 0s forwards }
        @keyframes sway { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(1.2deg)} }
        .plant-group { transform-origin:200px 480px; animation:sway 6s ease-in-out 6s infinite }
      `}</style>
      <svg viewBox="0 0 400 520" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
        <defs>
          <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <g className="plant-group">
          <line x1="100" y1="480" x2="300" y2="480" stroke="rgba(255,255,255,0.12)" strokeWidth="1" className="plant-ground"/>
          <path d="M200 478 C198 440 185 410 192 370 C199 330 215 310 208 270 C201 230 186 210 195 170 C203 135 212 115 205 85" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.6" strokeLinecap="round" className="plant-stem" filter="url(#glow)"/>
          <path d="M196 370 C175 355 150 345 145 320 C140 295 162 288 183 300 C196 308 196 330 196 370" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="plant-leaf-l"/>
          <path d="M196 370 C172 340 152 320 145 320" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.7" strokeLinecap="round" className="plant-leaf-l"/>
          <path d="M205 280 C228 262 255 258 262 235 C268 212 248 205 228 218 C212 228 207 255 205 280" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="plant-leaf-r"/>
          <path d="M205 280 C235 252 255 232 262 235" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.7" strokeLinecap="round" className="plant-leaf-r"/>
          <path d="M200 185 C182 172 165 168 160 152 C156 138 170 133 184 142 C194 149 199 168 200 185" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeLinecap="round" className="plant-leaf-s"/>
          <path d="M202 230 C215 220 225 208 218 196" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.9" strokeLinecap="round" className="plant-tendril-1"/>
          <path d="M198 310 C186 302 178 290 184 278" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.9" strokeLinecap="round" className="plant-tendril-2"/>
          <path d="M205 85 C202 65 195 52 205 38 C215 52 208 65 205 85" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" strokeLinecap="round" className="plant-petal-1" filter="url(#glow)"/>
          <path d="M205 85 C220 70 235 63 242 50 C230 44 218 55 205 85" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" strokeLinecap="round" className="plant-petal-2" filter="url(#glow)"/>
          <path d="M205 85 C228 82 242 78 252 68 C242 60 228 68 205 85" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.4" strokeLinecap="round" className="plant-petal-3" filter="url(#glow)"/>
          <path d="M205 85 C190 70 175 63 168 50 C180 44 192 55 205 85" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" strokeLinecap="round" className="plant-petal-4" filter="url(#glow)"/>
          <path d="M205 85 C182 82 168 78 158 68 C168 60 182 68 205 85" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.4" strokeLinecap="round" className="plant-petal-5" filter="url(#glow)"/>
          <circle cx="205" cy="68" r="9" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" className="plant-center" filter="url(#glow)"/>
          <circle cx="205" cy="68" r="3" fill="rgba(255,255,255,0.4)" className="plant-center"/>
        </g>
      </svg>
    </>
  )
}

/* ── Hero Section ── */
export function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const personalInfo = getPersonalInfo()
  const nameParts = personalInfo.name.split(" ")
  const linkedinUrl = personalInfo.social.find((item) => item.platform === "LinkedIn")?.url
  const githubUrl = personalInfo.social.find((item) => item.platform === "GitHub")?.url
  const leetcodeUrl = personalInfo.social.find((item) => item.platform === "LeetCode")?.url

  const glitch1 = useGlitchText("FULL-STACK SOFTWARE", 55)
  const glitch2 = useGlitchText("GENERATIVE AI · RAG · AGENTS", 48)
  const glitch3 = useGlitchText("JAVA · LANGGRAPH · NEXT.JS", 52)

  const navLinks = [
    { label: "Home",        href: "#hero" },
    { label: "Work",        href: "#projects" },
    { label: "About",       href: "#about" },
    { label: "Credentials", href: "#credentials" },
    { label: "Contact",     href: "#contact" },
  ]

  return (
    <section id="hero" className="relative bg-[#0a0a0a] overflow-hidden flex flex-col">

      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center justify-between px-5 sm:px-10 lg:px-14 py-4">

          {/* Logo */}
          <Link href="/" className="font-serif text-[15px] tracking-tight text-white shrink-0">
            {personalInfo.name}.
          </Link>

          {/* Desktop centre nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map(({ label, href }) => (
              <a key={label} href={href} className="text-[13px] text-white/60 hover:text-white transition-colors">
                {label}
              </a>
            ))}
          </div>

          {/* Desktop right — social + magnifier */}
          <div className="hidden md:flex items-center gap-5">
            {linkedinUrl && <a href={linkedinUrl} target="_blank" rel="noopener noreferrer"
              className="text-white/40 hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-[15px] h-[15px]" />
            </a>}
            {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer"
              className="text-white/40 hover:text-white transition-colors" aria-label="GitHub">
              <Github className="w-[15px] h-[15px]" />
            </a>}
            {leetcodeUrl && <a href={leetcodeUrl} target="_blank" rel="noopener noreferrer"
              className="text-white/40 hover:text-white transition-colors" aria-label="LeetCode">
              <LeetCodeIcon className="w-[15px] h-[15px]" />
            </a>}
            <div className="w-px h-4 bg-white/10" />
            <MagnifierButton />
          </div>

          {/* Mobile right — hamburger */}
          <button
            className="md:hidden text-white/60 hover:text-white transition-colors p-1"
            onClick={() => setMobileMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <XIcon className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0a0a0a] border-t border-white/5 px-5 py-6 flex flex-col gap-5">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-base text-white/70 hover:text-white transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            {/* Social icons row on mobile */}
            <div className="flex items-center gap-5 pt-2 border-t border-white/5">
              {linkedinUrl && <a href={linkedinUrl} target="_blank" rel="noopener noreferrer"
                className="text-white/40 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>}
              {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer"
                className="text-white/40 hover:text-white transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>}
              {leetcodeUrl && <a href={leetcodeUrl} target="_blank" rel="noopener noreferrer"
                className="text-white/40 hover:text-white transition-colors" aria-label="LeetCode">
                <LeetCodeIcon className="w-5 h-5" />
              </a>}
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero body ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">

        {/* ── Left — text ── */}
        <div className="relative z-10 flex flex-col justify-center
                        px-5 sm:px-10 lg:px-14
                        pt-28 pb-14 sm:pt-32 sm:pb-16
                        bg-[#0a0a0a]">

          {/* Glitch codes */}
          <div className="mb-6 sm:mb-8 space-y-1">
            <p className="font-mono text-[10px] sm:text-[11px] text-white/30 tracking-widest">{glitch1}</p>
            <p className="font-mono text-[10px] sm:text-[11px] text-white/20 tracking-widest">{glitch2}</p>
            <p className="font-mono text-[10px] sm:text-[11px] text-white/15 tracking-widest">{glitch3}</p>
          </div>

          <p className="mb-3 text-[13px] sm:text-sm text-white/50">
            {personalInfo.title}
          </p>

          {/* Name — smaller clamp on mobile */}
          <h1 className="font-serif leading-[0.9] tracking-tight">
            <span className="block text-[clamp(52px,13vw,124px)] text-white font-bold">{nameParts[0]}</span>
            <span className="block text-[clamp(52px,13vw,124px)] text-white/25 font-bold">{nameParts.slice(1).join(" ")}</span>
          </h1>

          {/* Tagline */}
          <p className="mt-6 text-sm sm:text-[17px] text-white/70 leading-snug max-w-[420px]">
            Building full-stack AI projects and reliable software, from agentic shopping experiences to digital banking systems.
          </p>

          {/* Meta strip */}
          <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-white/30 leading-relaxed">
            Roll No. {personalInfo.rollNumber} · CGPA 8.86/10
          </p>

          {/* CTA buttons */}
          <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects"
              className="text-[13px] bg-white text-black px-5 py-2.5 hover:bg-white/90 transition-colors font-medium">
              View work
            </a>
            <a href={`mailto:${personalInfo.email}`}
              className="text-[13px] border border-white/20 text-white px-5 py-2.5 hover:bg-white/8 transition-colors">
              Get in touch
            </a>
            <a href="/anisha-saha-resume.pdf" download
              className="text-[13px] border border-white/20 text-white px-5 py-2.5 hover:bg-white/8 transition-colors">
              Download CV ↓
            </a>
            {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer"
              className="text-[13px] border border-white/10 text-white/55 px-5 py-2.5 hover:bg-white/5 transition-colors">
              GitHub ↗
            </a>}
          </div>

          {/* Scroll hint */}
          <a href="#projects"
            className="inline-flex items-center gap-2 mt-8 text-[11px] text-white/25 hover:text-white/50 transition-colors border-l border-white/10 pl-3">
            View my projects
          </a>
        </div>

        {/* ── Right — illustration (desktop only) ── */}
        <div className="hidden lg:block relative min-h-screen overflow-hidden bg-[#0a0a0a]">
          <div className="absolute inset-0 flex items-center justify-center p-16 opacity-80">
            <GrowingPlant />
          </div>
        </div>

      </div>
    </section>
  )
}
