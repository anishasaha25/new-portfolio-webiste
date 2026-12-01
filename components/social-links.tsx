import { Github, Linkedin, Twitter, Code, Instagram, type LucideIcon } from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  Github,
  Linkedin,
  Twitter,
  Code,
  Instagram,
}

interface SocialLink {
  platform: string
  url: string
  icon: string
}

interface SocialLinksProps {
  socialLinks: SocialLink[]
}

export function SocialLinks({ socialLinks }: SocialLinksProps) {
  return (
    <div className="flex justify-center md:justify-start gap-2">
      {socialLinks.map((link, index) => {
        const IconComponent = iconMap[link.icon]

        return (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-lg bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center hover:border-cyan-500/40 hover:text-cyan-400 text-zinc-400 transition-all duration-200"
            aria-label={link.platform}
          >
            {IconComponent && <IconComponent className="w-4 h-4" />}
          </a>
        )
      })}
    </div>
  )
}
