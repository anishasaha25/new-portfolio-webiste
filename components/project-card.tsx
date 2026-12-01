import Link from "next/link"
import { ArrowUpRight, Github } from "lucide-react"

interface ProjectCardProps {
  title: string
  category: string
  description: string
  technologies: string[]
  slug: string
  githubUrl?: string
}

export function ProjectCard({ title, category, description, technologies, slug, githubUrl }: ProjectCardProps) {
  return (
    <div className="group relative h-full p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/60 hover:border-cyan-500/30 transition-all duration-300">
      {/* Category */}
      <span className="text-xs text-cyan-400 font-medium">{category}</span>

      {/* Title */}
      <h3 className="text-lg font-semibold mt-2 mb-3 text-white group-hover:text-cyan-300 transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-zinc-400 leading-relaxed mb-4 line-clamp-3">
        {description}
      </p>

      {/* Technologies */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {technologies.map((tech, index) => (
          <span
            key={index}
            className="px-2 py-0.5 text-[11px] bg-zinc-800/80 text-zinc-400 rounded border border-zinc-700/50"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-3 mt-auto">
        <Link
          href={`/projects/${slug}`}
          className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-cyan-400 transition-colors"
        >
          View Details
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  )
}
