import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.05.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}
import {
  OPERATING_PRINCIPLES,
  PROFILE,
  PROJECTS,
  SKILLS_MATRIX,
  type Project,
} from './data/portfolio'
import { Navbar } from './components/Navbar'
import { HeroControlPlane } from './components/HeroControlPlane'
import { ArchitectureDiagram } from './components/ArchitectureDiagram'
import { ProjectDrawer } from './components/ProjectDrawer'
import { ResumeView } from './components/ResumeView'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showResume, setShowResume] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  if (showResume) {
    return <ResumeView onClose={() => setShowResume(false)} />
  }

  const [flagship, ...secondaryProjects] = PROJECTS

  return (
    <div id="top" className="min-h-[100dvh] overflow-x-clip bg-[#0B0E14] text-[#E6EDF3]">
      <Navbar onOpenResume={() => setShowResume(true)} />

      <main>
        {/* Asymmetric Hero Section */}
        <section className="relative overflow-hidden border-b border-white/8 bg-grid-blueprint">
          <div className="pointer-events-none absolute inset-0 bg-radial-top" />
          <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24 lg:pt-20">
            {/* Left column — Identity & First Impression */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="min-w-0 lg:col-span-5"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 status-dot-pulse" />
                <span>{PROFILE.availability}</span>
              </div>

              <div className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
                {PROFILE.name} · {PROFILE.role}
              </div>

              <h1 className="mt-3 font-display text-[clamp(1.95rem,4.4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                {PROFILE.headline}
              </h1>

              <p className="mt-5 max-w-[54ch] text-[15.5px] leading-relaxed text-slate-400">
                {PROFILE.subheadline}
              </p>

              {/* Primary CTA + restrained utility links */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#systems"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#04241A] transition hover:bg-emerald-400 active:translate-y-px"
                >
                  Explore Systems
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowResume(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/14 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-white/28 hover:bg-white/[0.06] active:translate-y-px"
                >
                  <FileText className="h-4 w-4 text-emerald-400" />
                  Resume / PDF
                </button>
              </div>

              {/* Compact social / location strip */}
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" />
                  {PROFILE.location}
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[32px] items-center gap-1.5 font-mono transition hover:text-emerald-300"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[32px] items-center gap-1.5 font-mono transition hover:text-emerald-300"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[32px] items-center gap-1.5 font-mono transition hover:text-emerald-300"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex min-h-[32px] items-center gap-1.5 font-mono transition hover:text-emerald-300"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {PROFILE.phone}
                </a>
              </div>
            </motion.div>

            {/* Right column — Interactive Infrastructure Control Plane */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.08, ease: 'easeOut' }}
              className="min-w-0 lg:col-span-7"
            >
              <HeroControlPlane onSelectProject={setSelectedProject} />
            </motion.div>
          </div>
        </section>

        {/* Featured Systems — Asymmetric Showcase (Flagship full-width + 2-column split) */}
        <section
          id="systems"
          className="mx-auto max-w-[1320px] px-5 py-[clamp(3.5rem,7vw,5.5rem)] sm:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
                Production Systems
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold tracking-[-0.025em] text-white">
                Built, hardened, and verified end to end
              </h2>
            </div>
            <p className="max-w-[44ch] text-sm leading-relaxed text-slate-400">
              Select any system to open the full architecture report, security posture, and
              incident postmortems.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {/* Flagship wide card — SeniorOps AI */}
            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111620] transition-colors hover:border-emerald-500/35"
            >
              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                <div className="min-w-0 space-y-5 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                      {flagship.code}
                    </span>
                    <span className="text-slate-400">{flagship.environment}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {flagship.name}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-300">
                      {flagship.tagline}
                    </p>
                    {flagship.liveNote && (
                      <p className="mt-2 text-xs leading-relaxed text-amber-300/90">
                        {flagship.liveNote}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {flagship.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-white/8 bg-[#0B0E14]/80 p-3"
                      >
                        <div className="font-mono text-lg font-semibold text-white">
                          {m.value}
                        </div>
                        <div className="text-[11.5px] font-medium text-emerald-300">
                          {m.label}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500">{m.detail}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {flagship.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(flagship)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-4 py-2 font-mono text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Architecture Case Study
                    </button>
                    <a
                      href={flagship.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/12 px-3.5 py-2 font-mono text-xs text-slate-300 transition hover:border-white/25 hover:text-white"
                    >
                      {flagship.liveLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={flagship.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/12 px-3.5 py-2 font-mono text-xs text-slate-300 transition hover:border-white/25 hover:text-white"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-7">
                  <ArchitectureDiagram diagram={flagship.diagram} />
                </div>
              </div>
            </motion.article>

            {/* Asymmetric 2-column split — PharmaCore & NurseConnect */}
            <div className="grid gap-6 lg:grid-cols-2">
              {secondaryProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#111620] p-5 transition-colors hover:border-emerald-500/35 sm:p-7"
                >
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                          {project.code}
                        </span>
                        <span className="text-slate-400">{project.period}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[32px] items-center gap-1 font-mono text-[11px] text-slate-400 transition hover:text-emerald-300"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[32px] items-center gap-1 font-mono text-[11px] text-slate-400 transition hover:text-emerald-300"
                        >
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                        {project.name}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-slate-400">
                        {project.environment}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {project.tagline}
                      </p>
                      {project.liveNote && (
                        <p className="mt-2 text-xs leading-relaxed text-amber-300/90">
                          {project.liveNote}
                        </p>
                      )}
                    </div>

                    <ArchitectureDiagram diagram={project.diagram} compact />

                    <div className="grid grid-cols-2 gap-2.5">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg border border-white/8 bg-[#0B0E14]/75 p-2.5"
                        >
                          <div className="font-mono text-base font-semibold text-white">
                            {m.value}
                          </div>
                          <div className="text-[11px] font-medium text-emerald-300">
                            {m.label}
                          </div>
                          <div className="mt-0.5 text-[10.5px] text-slate-500">{m.detail}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-white/8 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 font-mono text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Read Case Study &amp; Postmortems
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Operating Principles — clean border-top editorial layout */}
        <section
          id="principles"
          className="border-y border-white/8 bg-[#0E121B]"
        >
          <div className="mx-auto max-w-[1320px] px-5 py-[clamp(3.5rem,7vw,5rem)] sm:px-8">
            <div className="max-w-[54ch]">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
                Engineering Standards
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.3rem)] font-bold tracking-[-0.025em] text-white">
                How I build infrastructure
              </h2>
            </div>

            <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {OPERATING_PRINCIPLES.map((item) => (
                <div key={item.index} className="border-t border-white/12 pt-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-emerald-400">
                      {item.index}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Stack Matrix */}
        <section
          id="stack"
          className="mx-auto max-w-[1320px] px-5 py-[clamp(3.5rem,7vw,5rem)] sm:px-8"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
                Capabilities
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.25rem)] font-bold tracking-[-0.025em] text-white">
                Tools applied in live deployments
              </h2>
              <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-slate-400">
                Every tool listed here backs one or more of the three live architectures above —
                no padding, no tutorial-only badges.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
              {SKILLS_MATRIX.map((group) => (
                <div
                  key={group.domain}
                  className="grid gap-3 py-5 sm:grid-cols-12 sm:items-start"
                >
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200 sm:col-span-4">
                    {group.domain}
                  </div>
                  <div className="flex flex-wrap gap-2 sm:col-span-8">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-[#111620] px-2.5 py-1 text-xs text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Background: Experience & Education */}
        <section
          id="background"
          className="border-t border-white/8 bg-[#0E121B]"
        >
          <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-[clamp(3.5rem,7vw,5rem)] sm:px-8 lg:grid-cols-2">
            {/* Experience */}
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Experience</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                Industry Foundation
              </h2>

              <div className="mt-6 space-y-5">
                {PROFILE.experience.map((exp) => (
                  <div
                    key={exp.role}
                    className="rounded-2xl border border-white/10 bg-[#111620] p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-slate-400">
                          {exp.company}
                        </p>
                      </div>
                      <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-300">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-400">{exp.focus}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                      {exp.points.map((pt) => (
                        <li key={pt} className="border-l-2 border-emerald-500/40 pl-3">
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                Academic Credentials
              </h2>

              <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111620]">
                {PROFILE.education.map((edu) => (
                  <div key={edu.degree} className="p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-white">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-xs text-slate-400">{edu.period}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-400">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer id="contact" className="no-print border-t border-white/10 bg-[#0B0E14]">
        <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-[54ch]">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
                Get in Touch
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.025em] text-white">
                Hiring for DevOps, Cloud, or Platform Engineering?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Happy to walk through any architecture diagram, Terraform state refactor, or
                incident fix shown on this page.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#04241A] transition hover:bg-emerald-400 active:translate-y-px"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/14 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-slate-200 transition hover:border-white/28"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>

              <a
                href={PROFILE.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/14 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-slate-200 transition hover:border-white/28"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                {PROFILE.phone}
              </a>

              <button
                type="button"
                onClick={() => setShowResume(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/14 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-slate-200 transition hover:border-emerald-400/40 hover:text-emerald-300"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume PDF
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6 font-mono text-xs text-slate-500">
            <span>
              {PROFILE.name} · {PROFILE.role} · {PROFILE.location}
            </span>
            <div className="flex items-center gap-5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-slate-200"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-slate-200"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="transition hover:text-slate-200"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Case-study deep-dive slide-over drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}

export default App
