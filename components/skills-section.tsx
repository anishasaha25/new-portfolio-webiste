"use client"

import { useState } from "react"
import { getTechnicalSkillsInfo } from "@/lib/data"

interface SkillCategory {
  id: string
  label: string
  skills: string[]
}

const technicalSkills = getTechnicalSkillsInfo()
const CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    skills: technicalSkills.languages,
  },
  {
    id: "backend",
    label: "Backend & Databases",
    skills: technicalSkills.backendAndDatabases,
  },
  {
    id: "development",
    label: "Development",
    skills: technicalSkills.development,
  },
  {
    id: "ai",
    label: "AI / ML & Data",
    skills: technicalSkills.aiAndData,
  },
  {
    id: "cloud",
    label: "Cloud, DevOps & Tools",
    skills: technicalSkills.cloudAndTools,
  },
  {
    id: "fundamentals",
    label: "CS Fundamentals",
    skills: technicalSkills.csFundamentals,
  },
]

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>("ai")
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  const active = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0]

  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">

        {/* Header */}
        <p className="section-label mb-3">[ TECHNICAL SKILLS ]</p>
        <h2 className="text-3xl sm:text-4xl font-bold max-w-3xl leading-tight">
          A practical toolkit for building intelligent, reliable software.
        </h2>

        {/* Layout: tab list left + skills right */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* ── Category tabs (left) ── */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-1 flex-wrap lg:flex-nowrap overflow-x-auto pb-2 lg:pb-0 -mx-2 px-2 lg:mx-0 lg:px-0">
            {CATEGORIES.map((cat) => {
              const isActive = cat.id === activeId
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveId(cat.id)}
                  className={[
                    "group relative text-left px-3 lg:px-4 py-2 lg:py-3 transition-all duration-200 text-sm whitespace-nowrap shrink-0",
                    "border-l-2",
                    isActive
                      ? "border-white text-white bg-white/5"
                      : "border-white/10 text-white/35 hover:text-white/70 hover:border-white/30 hover:bg-white/[0.03]",
                  ].join(" ")}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span>{cat.label}</span>
                    <span
                      className={[
                        "text-[10px] font-mono transition-colors",
                        isActive ? "text-white/40" : "text-white/15 group-hover:text-white/25",
                      ].join(" ")}
                    >
                      {String(cat.skills.length).padStart(2, "0")}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* ── Skills display (right) ── */}
          <div className="lg:col-span-8">

            {/* Active category title + count */}
            <div className="flex items-baseline gap-4 mb-8 pb-4 border-b border-white/8">
              <h3 className="text-xl font-semibold">{active.label}</h3>
              <span className="text-xs text-white/30 font-mono">{active.skills.length} skills</span>
            </div>

            {/* Skill tags — interactive */}
            <div
              key={activeId}
              className="flex flex-wrap gap-3"
              style={{ animation: "skillsFadeIn 0.3s ease forwards" }}
            >
              {active.skills.map((skill, i) => (
                <button
                  key={skill}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className={[
                    "relative px-4 py-2 text-sm border transition-all duration-200 cursor-default",
                    hoveredSkill === skill
                      ? "border-white text-white bg-white/8"
                      : "border-white/12 text-white/55 hover:border-white/40 hover:text-white/90 hover:bg-white/5",
                  ].join(" ")}
                  style={{
                    animationDelay: `${i * 30}ms`,
                    animation: `skillTagIn 0.35s ease both`,
                  }}
                >
                  {skill}
                </button>
              ))}
            </div>

            {/* Hovered skill detail line */}
            <div className="mt-8 h-5">
              {hoveredSkill && (
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/25">
                  {hoveredSkill} · {active.label}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom — all skills count strip */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap items-center gap-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveId(cat.id)}
              className={[
                "text-[11px] uppercase tracking-wider transition-colors",
                cat.id === activeId ? "text-white/70" : "text-white/20 hover:text-white/45",
              ].join(" ")}
            >
              {cat.label}
              <span className="ml-1.5 text-white/15">{cat.skills.length}</span>
            </button>
          ))}
          <span className="ml-auto text-[11px] text-white/15 font-mono">
            {CATEGORIES.reduce((s, c) => s + c.skills.length, 0)} total
          </span>
        </div>

      </div>

      <style>{`
        @keyframes skillsFadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes skillTagIn {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
