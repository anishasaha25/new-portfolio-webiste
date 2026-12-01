interface ExperienceCardProps {
  title: string
  company: string
  period: string
  description: string
  achievements: string[]
  technologies: string[]
}

export function ExperienceCard({
  title,
  company,
  period,
  description,
  achievements,
  technologies,
}: ExperienceCardProps) {
  return (
    <div className="p-5 sm:p-6 rounded-xl bg-zinc-900/60 border border-zinc-800/60 hover:border-zinc-700/80 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white">{title}</h3>
          <p className="text-sm text-cyan-400 mt-0.5">{company}</p>
        </div>
        <span className="text-xs text-zinc-500 bg-zinc-800/70 px-2.5 py-1 rounded-full self-start whitespace-nowrap">
          {period}
        </span>
      </div>

      <p className="text-sm text-zinc-400 mt-3">{description}</p>

      <ul className="mt-4 space-y-2">
        {achievements.map((achievement, index) => (
          <li key={index} className="flex items-start text-sm text-zinc-300">
            <span className="text-cyan-400 mr-2 mt-0.5 flex-shrink-0">▹</span>
            <span>{achievement}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-zinc-800/50">
        {technologies.map((tech, index) => (
          <span
            key={index}
            className="px-2 py-0.5 text-[11px] bg-zinc-800/80 text-zinc-400 rounded border border-zinc-700/50"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
