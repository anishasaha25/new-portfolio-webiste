import Link from "next/link"
import { getProjectBySlug, getPersonalInfo } from "@/lib/data"
import { notFound } from "next/navigation"

interface ProjectPageProps {
  params: {
    slug: string
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug)
  const personalInfo = getPersonalInfo()

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-4 flex items-center justify-between">
          <Link href="/" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
            {personalInfo.name}
          </Link>
          <Link href="/" className="text-xs uppercase tracking-wider text-white/50 hover:text-white transition-colors">
            ← Back
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-32 pb-24">
        {/* Project Header */}
        <div className="mb-20">
          <p className="text-xs uppercase tracking-[0.2em] text-white/30 mb-4">{project.category}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight">
            {project.title}
          </h1>
          <p className="text-lg text-white/50 mt-6 max-w-2xl leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap gap-8 mt-10 text-xs uppercase tracking-wider text-white/30">
            <div>
              <span className="block text-white/15 mb-1">Year</span>
              <span className="text-white/50">{project.year}</span>
            </div>
          </div>

        </div>

        {/* Description */}
        <div className="border-t border-white/5 pt-16 mb-16">
          <p className="section-label mb-6">[ OVERVIEW ]</p>
          <div className="max-w-3xl space-y-5">
            {project.description.map((paragraph, index) => (
              <p key={index} className="text-base text-white/60 leading-relaxed">{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="border-t border-white/5 pt-16 mb-16">
          <p className="section-label mb-6">[ KEY FEATURES ]</p>
          <div className="max-w-3xl">
            <ul className="space-y-3">
              {project.features.map((feature, index) => (
                <li key={index} className="flex items-start text-sm text-white/50">
                  <span className="text-white/20 mr-4 mt-0.5 font-mono text-xs">{String(index + 1).padStart(2, "0")}</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technologies */}
        <div className="border-t border-white/5 pt-16 mb-16">
          <p className="section-label mb-6">[ TECHNOLOGIES ]</p>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="text-xs uppercase tracking-wider text-white/40 border border-white/10 px-3 py-1.5"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Related Projects */}
        {project.relatedProjects && project.relatedProjects.length > 0 && (
          <div className="border-t border-white/5 pt-16">
            <p className="section-label mb-6">[ MORE PROJECTS ]</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.relatedProjects.map((related, index) => (
                <Link
                  key={index}
                  href={`/projects/${related.slug}`}
                  className="group py-6 border-b border-white/5 hover:border-white/20 transition-colors"
                >
                  <p className="text-xs uppercase tracking-wider text-white/25 mb-2">{related.category}</p>
                  <h3 className="text-xl font-semibold group-hover:text-white/70 transition-colors">
                    {related.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          <p className="text-xs text-white/30">© 2026 {personalInfo.name}</p>
          <Link href="/" className="text-xs text-white/30 hover:text-white/60 transition-colors">
            Back to home
          </Link>
        </div>
      </footer>
    </main>
  )
}
