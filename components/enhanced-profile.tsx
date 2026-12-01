"use client"

import { Badge } from "@/components/ui/badge"
import { SocialLinks } from "@/components/social-links"
import { MapPin, Mail, Sparkles } from "lucide-react"
import { getPersonalInfo, getAboutInfo } from "@/lib/data"

export function EnhancedProfile() {
  const personalInfo = getPersonalInfo()
  const aboutInfo = getAboutInfo()

  return (
    <section className="relative">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div
            className="flex w-32 h-32 sm:w-40 sm:h-40 items-center justify-center rounded-full border-2 border-zinc-800 bg-zinc-900 text-3xl sm:text-4xl font-semibold text-zinc-300 ring-4 ring-cyan-500/10"
            aria-label={`${personalInfo.name} initials`}
          >
            {personalInfo.name.split(/\s+/).map((part) => part[0]).join("")}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {personalInfo.name}
          </h1>
          <p className="text-lg sm:text-xl text-cyan-400 mt-2 font-medium">
            {personalInfo.title}
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4 mt-3 text-sm text-zinc-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {personalInfo.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              {personalInfo.email}
            </span>
          </div>

          <p className="mt-5 text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
            {aboutInfo.bio}
          </p>

          {/* Badges */}
          <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-5">
            {personalInfo.badges.map((badge, index) => (
              <Badge
                key={index}
                variant="outline"
                className="bg-zinc-900/80 border-zinc-700 text-zinc-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
              >
                <Sparkles className="w-3 h-3 mr-1.5 text-cyan-400" />
                {badge}
              </Badge>
            ))}
          </div>

          {/* Social Links */}
          <div className="mt-5">
            <SocialLinks socialLinks={personalInfo.social} />
          </div>
        </div>
      </div>
    </section>
  )
}
