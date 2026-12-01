import Link from "next/link"
import { HeroSection } from "@/components/hero-section"
import { SectionIndicator } from "@/components/section-indicator"
import { SkillsSection } from "@/components/skills-section"
import {
  getAllProjects,
  getExperienceInfo,
  getCredentialsInfo,
  getPersonalInfo,
  getAboutInfo,
} from "@/lib/data"

export default function Home() {
  const projects       = getAllProjects()
  const experienceInfo = getExperienceInfo()
  const credentialsInfo= getCredentialsInfo()
  const personalInfo   = getPersonalInfo()
  const aboutInfo      = getAboutInfo()

  return (
    <main className="bg-[#0a0a0a] text-white">

      <SectionIndicator />
      <HeroSection />

      {/* ═══════════════════════════════════════
          PROJECTS
      ═══════════════════════════════════════ */}
      <section id="projects" className="py-16 sm:py-24 lg:py-28 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">

          {/* heading */}
          <div data-reveal="left" data-delay="0">
            <p className="section-label mb-3">[ SELECTED PROJECTS ]</p>
          </div>
          <div data-reveal="up" data-delay="80">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold max-w-3xl leading-tight">
              AI-powered apps, agentic systems, and distributed platforms — built end to end.
            </h2>
          </div>

          {/* project rows */}
          <div className="mt-16 divide-y divide-white/8">
            {projects.map((project, index) => (
              <div key={project.id} data-reveal="up" data-delay={`${index * 100}`}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-4 items-start py-10 first:pt-0 hover:pl-2 transition-all duration-300"
                >
                  <div className="lg:col-span-1">
                    <span className="text-xs text-white/25 font-mono">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="lg:col-span-7">
                    <h3 className="text-xl sm:text-2xl font-semibold group-hover:text-white/70 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/45 mt-2 max-w-xl leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>
                  <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <span key={i} className="text-[10px] uppercase tracking-wider text-white/25 border border-white/8 px-2.5 py-1 group-hover:border-white/20 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          ABOUT
      ═══════════════════════════════════════ */}
      <section id="about" className="py-16 sm:py-24 lg:py-28 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">

          <div data-reveal="left" data-delay="0">
            <p className="section-label mb-3">[ ABOUT ]</p>
          </div>
          <div data-reveal="up" data-delay="80">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold max-w-4xl leading-tight">
              I build systems that think, learn, and scale.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* bio */}
            <div data-stagger className="space-y-5">
              <p className="text-base text-white/55 leading-relaxed">{aboutInfo.bio}</p>
              <p className="text-base text-white/55 leading-relaxed">
                I have explored Generative AI and LLMs through a VIT Chennai research internship, building
                context-aware applications and RAG systems while experimenting with QLoRA, MixLoRA, and PEFT.
              </p>
              <p className="text-base text-white/55 leading-relaxed">
                My project work includes an agentic quick-commerce app, an offline-first wellness companion,
                and a microservices-based digital banking platform.
              </p>
            </div>

            {/* focus + interests */}
            <div data-reveal="left" data-delay="100">
              <h3 className="text-xs uppercase tracking-[0.15em] text-white/30 mb-5">Focus Areas</h3>
              <ul data-stagger className="space-y-3">
                {aboutInfo.focus.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-white/50">
                    <span className="text-white/15 mt-0.5">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <h3 className="text-xs uppercase tracking-[0.15em] text-white/30 mb-4">Interests</h3>
                <div data-stagger className="flex flex-wrap gap-2">
                  {aboutInfo.interests.map((interest, index) => (
                    <span key={index} className="text-xs uppercase tracking-wider text-white/35 border border-white/8 px-3 py-1.5">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SKILLS (client component, self-animated)
      ═══════════════════════════════════════ */}
      <SkillsSection />

      {/* ═══════════════════════════════════════
          JOURNEY
      ═══════════════════════════════════════ */}
      <section id="experience" className="py-16 sm:py-24 lg:py-28 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">

          <div data-reveal="left">
            <p className="section-label mb-3">[ MY JOURNEY ]</p>
          </div>
          <div data-reveal="up" data-delay="80">
            <h2 className="text-3xl sm:text-4xl font-bold max-w-3xl leading-tight mb-16">
              From fundamentals to AI research and beyond.
            </h2>
          </div>

          <div className="divide-y divide-white/8">
            {experienceInfo.map((exp, index) => (
              <div
                key={index}
                data-reveal="up"
                data-delay={`${index * 120}`}
                className="py-10 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-3">
                  <p className="text-xs uppercase tracking-wider text-white/30">{exp.company}</p>
                  <p className="text-xs text-white/20 mt-1">{exp.period}</p>
                </div>
                <div className="lg:col-span-9">
                  <h3 className="text-xl sm:text-2xl font-semibold">{exp.title}</h3>
                  <p className="text-sm text-white/45 mt-3">{exp.description}</p>
                  <ul data-stagger className="mt-4 space-y-2">
                    {exp.achievements.map((a, i) => (
                      <li key={i} className="text-sm text-white/35 flex items-start">
                        <span className="text-white/15 mr-3 mt-0.5">—</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                  <div data-stagger className="flex flex-wrap gap-2 mt-5">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="text-[10px] uppercase tracking-wider text-white/20 border border-white/8 px-2 py-0.5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CREDENTIALS
      ═══════════════════════════════════════ */}
      <section id="credentials" className="py-16 sm:py-24 lg:py-28 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">

          <div data-reveal="left">
            <p className="section-label mb-3">[ CREDENTIALS ]</p>
          </div>
          <div data-reveal="up" data-delay="80">
            <h2 className="text-3xl sm:text-4xl font-bold max-w-3xl leading-tight mb-16">
              Education, certifications, and recognition.
            </h2>
          </div>

          {/* Education */}
          <div className="mb-14" data-reveal="up" data-delay="100">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-white/25 mb-6">Education</h3>
            <div data-stagger className="space-y-6">
              {credentialsInfo.education.map((edu, index) => (
                <div key={index} className="border-l border-white/10 pl-6">
                  <h4 className="text-base font-semibold">{edu.degree}</h4>
                  <p className="text-sm text-white/45 mt-1">{edu.institution}</p>
                  <p className="text-xs text-white/25 mt-1">
                    {edu.year} · <span className="text-white/40">{edu.cgpa}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-14" data-reveal="up" data-delay="150">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-white/25 mb-6">Certifications</h3>
            <div data-stagger className="divide-y divide-white/5">
              {credentialsInfo.certifications.map((cert, index) => (
                <div key={index} className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="text-sm font-medium text-white/75">
                      {cert.name}
                    </h4>
                    <p className="text-xs text-white/25 mt-0.5">
                      {cert.issuer}{cert.date && ` · ${cert.date}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div data-reveal="up" data-delay="180">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-white/25 mb-6">
              Achievements & Recognition
            </h3>
            <div data-stagger className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {credentialsInfo.achievements.map((achievement, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-white/10 text-xs mt-0.5">●</span>
                  <p className="text-sm text-white/45">{achievement}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CONTACT
      ═══════════════════════════════════════ */}
      <section id="contact" className="py-16 sm:py-24 lg:py-28 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">

          <div data-reveal="left">
            <p className="section-label mb-3">[ CONTACT ]</p>
          </div>
          <div data-reveal="up" data-delay="80">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold max-w-3xl leading-tight">
              Let&apos;s build something meaningful.
            </h2>
          </div>
          <div data-reveal="up" data-delay="140">
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/30 mt-4">
              Chennai, Tamil Nadu, India
            </p>
          </div>

          <div data-stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            <a href={`mailto:${personalInfo.email}`} className="group">
              <p className="text-[10px] uppercase tracking-wider text-white/25 mb-1">Email</p>
              <p className="text-sm text-white/60 group-hover:text-white transition-colors">
                {personalInfo.email}
              </p>
            </a>
            <a href={`tel:${personalInfo.phone.replaceAll(" ", "")}`} className="group">
              <p className="text-[10px] uppercase tracking-wider text-white/25 mb-1">Phone</p>
              <p className="text-sm text-white/60 group-hover:text-white transition-colors">{personalInfo.phone}</p>
            </a>
            {personalInfo.social.map((social) => (
              <a key={social.platform} href={social.url} target="_blank" rel="noopener noreferrer" className="group">
                <p className="text-[10px] uppercase tracking-wider text-white/25 mb-1">{social.platform}</p>
                <p className="text-sm text-white/60 group-hover:text-white transition-colors">Visit profile ↗</p>
              </a>
            ))}
          </div>

          <div data-reveal="up" data-delay="300" className="mt-10">
            <a
              href={`mailto:${personalInfo.email}?subject=Let's collaborate`}
              className="inline-flex items-center gap-2 text-[13px] bg-white text-black px-5 py-2.5 hover:bg-white/90 transition-colors font-medium"
            >
              Start a conversation
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════ */}
      <footer className="py-8 border-t border-white/5">
        <div
          data-stagger
          className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-white/25">© 2026 {personalInfo.name}</p>
          <div className="flex items-center gap-6">
            <a href="#projects"     className="text-xs text-white/25 hover:text-white/50 transition-colors">Work</a>
            <a href="#about"        className="text-xs text-white/25 hover:text-white/50 transition-colors">About</a>
            <a href="#credentials"  className="text-xs text-white/25 hover:text-white/50 transition-colors">Credentials</a>
          </div>
          <p className="text-xs text-white/25">VIT Chennai, India</p>
        </div>
      </footer>

    </main>
  )
}
