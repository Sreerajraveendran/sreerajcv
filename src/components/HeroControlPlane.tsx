import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Layers, Terminal } from 'lucide-react'
import { PROJECTS, TERMINAL_SNIPPETS, type Project } from '../data/portfolio'
import { ArchitectureDiagram } from './ArchitectureDiagram'

function RepoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.05.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

interface HeroControlPlaneProps {
  onSelectProject: (project: Project) => void
}

export function HeroControlPlane({ onSelectProject }: HeroControlPlaneProps) {
  const [activeId, setActiveId] = useState<Project['id']>('seniorops')
  const activeProject = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0]
  const snippet = TERMINAL_SNIPPETS[activeId]

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border border-white/12 bg-[#10151F]/95 shadow-2xl shadow-black/40">
      {/* Control-plane window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-[#0D1119] px-3.5 py-3 sm:px-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-emerald-400 status-dot-pulse" />
          <span className="font-mono text-[11px] font-medium text-slate-300">
            topology-viewer
          </span>
        </div>

        {/* Switchable live stacks */}
        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-white/8 bg-[#0B0E14] p-0.5">
          {PROJECTS.map((project) => {
            const isActive = project.id === activeId
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveId(project.id)}
                className={`relative rounded-md px-2 py-1 font-mono text-[10.5px] transition-colors sm:px-2.5 sm:text-[11px] ${
                  isActive ? 'text-emerald-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-stack-tab"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-md border border-emerald-500/35 bg-emerald-500/12"
                  />
                )}
                <span className="relative z-10">{project.id}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="space-y-4"
          >
            {/* Active deployment header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-emerald-400">
                    {activeProject.code}
                  </span>
                  <h2 className="font-display text-lg font-semibold text-white">
                    {activeProject.name}
                  </h2>
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                  {activeProject.environment}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${activeProject.name} GitHub repository`}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-200 transition hover:border-emerald-400/40 hover:text-emerald-300"
                >
                  <RepoIcon className="h-3.5 w-3.5" />
                  Repo
                </a>
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-200 transition hover:border-emerald-400/40 hover:text-emerald-300"
                >
                  Live
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectProject(activeProject)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-1 font-mono text-[11px] text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  <Layers className="h-3.5 w-3.5" />
                  Inspect
                </button>
              </div>
            </div>

            {activeProject.liveNote && (
              <p className="text-xs leading-relaxed text-amber-300/90">
                {activeProject.liveNote}
              </p>
            )}

            {/* Real SVG Architecture Diagram */}
            <ArchitectureDiagram diagram={activeProject.diagram} compact />

            {/* Compact real verification output */}
            <div className="min-w-0 overflow-x-auto rounded-xl border border-white/10 bg-[#0A0D13] p-3.5 font-mono text-[11px] leading-relaxed">
              <div className="flex items-start gap-2 border-b border-white/8 pb-2 text-slate-300">
                <Terminal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span className="break-all sm:break-normal">
                  <span className="text-emerald-400">$</span> {snippet.prompt}
                </span>
              </div>
              <div className="mt-2.5 space-y-1 text-slate-400">
                {snippet.lines.map((line) => (
                  <div key={line} className="break-words sm:break-normal">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
