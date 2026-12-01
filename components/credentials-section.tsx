import { GraduationCap, Award } from "lucide-react"
import { AnimatedSection } from "@/components/animated-section"
import { getCredentialsInfo } from "@/lib/data"

export function CredentialsSection() {
  const credentialsInfo = getCredentialsInfo()

  return (
    <div className="space-y-10">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <Award className="w-5 h-5 text-cyan-400" />
        <h2 className="text-2xl font-bold">Credentials</h2>
      </div>

      {/* Education */}
      <AnimatedSection animation="fade-up" delay={100}>
        <div>
          <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-cyan-400" />
            Education
          </h3>
          <div className="space-y-3">
            {credentialsInfo.education.map((edu, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/60"
              >
                <h4 className="text-sm font-semibold text-white">{edu.degree}</h4>
                <p className="text-xs text-zinc-400 mt-1">{edu.institution}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-zinc-500">{edu.year}</span>
                  <span className="text-xs text-cyan-400 font-medium">{edu.cgpa}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Certifications */}
      <AnimatedSection animation="fade-up" delay={200}>
        <div>
          <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Award className="w-4 h-4 text-cyan-400" />
            Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {credentialsInfo.certifications.map((cert, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/60 block"
              >
                <h4 className="text-sm font-medium text-white">{cert.name}</h4>
                <p className="text-xs text-zinc-500 mt-1.5">
                  {cert.issuer}{cert.date && ` · ${cert.date}`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
