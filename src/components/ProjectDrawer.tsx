import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  X,
} from 'lucide-react'
import type { Project } from '../data/portfolio'
import { ArchitectureDiagram } from './ArchitectureDiagram'

function RepoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.05.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

interface ProjectDrawerProps {
  project: Project | null
  onClose: () => void
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div className="no-print fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/68 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} architecture report`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-hidden border-l border-white/12 bg-[#0D1119] shadow-2xl"
          >
            {/* Sticky header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#0B0E14]/95 px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-emerald-400">
                  <span>{project.code}</span>
                  <span className="text-slate-600">·</span>
                  <span className="text-slate-400">{project.environment}</span>
                  <span className="text-slate-600">·</span>
                  <span className="text-slate-400">{project.period}</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
                  {project.name}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3 py-2 font-mono text-xs text-slate-200 transition hover:border-white/25 hover:text-white"
                >
                  <RepoIcon className="h-3.5 w-3.5" />
                  Repo
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-3 py-2 font-mono text-xs text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  Open Live
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:bg-white/6 hover:text-white"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6 sm:px-8">
              <p className="max-w-[65ch] text-[15px] leading-relaxed text-slate-300">
                {project.summary}
              </p>
              {project.liveNote && (
                <p className="max-w-[65ch] text-sm leading-relaxed text-amber-300/90">
                  {project.liveNote}
                </p>
              )}

              {/* Verified metrics strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-[#111620] p-3.5"
                  >
                    <div className="font-mono text-xl font-semibold text-white">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-emerald-300">
                      {m.label}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-slate-400">
                      {m.detail}
                    </div>
                  </div>
                ))}
              </div>

              {/* Diagram */}
              <div>
                <h3 className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
                  Architecture Topology
                </h3>
                <ArchitectureDiagram diagram={project.diagram} />
              </div>

              {/* Categorized highlights */}
              <div className="space-y-5">
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
                  Engineering Highlights
                </h3>
                {project.highlights.map((group) => (
                  <div
                    key={group.category}
                    className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0"
                  >
                    <h4 className="font-display text-sm font-semibold text-white">
                      {group.category}
                    </h4>
                    <ul className="mt-2.5 space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/85" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Security posture */}
              <div className="rounded-xl border border-white/10 bg-[#111620] p-5">
                <div className="flex items-center gap-2 text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  <h3 className="font-mono text-xs font-medium uppercase tracking-wider">
                    Security Posture
                  </h3>
                </div>
                <ul className="mt-3 grid gap-2.5 text-sm leading-relaxed text-slate-300 sm:grid-cols-2">
                  {project.securityPosture.map((line) => (
                    <li key={line} className="border-l-2 border-emerald-500/35 pl-3">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Incidents & fixes */}
              <div className="rounded-xl border border-white/10 bg-[#0B0E14] p-5">
                <div className="flex items-center gap-2 text-slate-200">
                  <AlertTriangle className="h-4 w-4 text-amber-400" />
                  <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-300">
                    Real Incidents Solved During Build
                  </h3>
                </div>
                <div className="mt-4 divide-y divide-white/8">
                  {project.incidents.map((inc) => (
                    <div key={inc.problem} className="space-y-1.5 py-3.5 first:pt-0 last:pb-0">
                      <div className="text-sm font-medium text-slate-100">
                        <span className="mr-2 font-mono text-xs text-amber-400">issue</span>
                        {inc.problem}
                      </div>
                      <div className="text-sm leading-relaxed text-slate-400">
                        <span className="mr-2 font-mono text-xs text-emerald-400">fix</span>
                        {inc.fix}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack tags */}
              <div className="pb-4">
                <h3 className="mb-2.5 font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
