import { useState } from 'react'
import { FileText, Menu, Terminal, X } from 'lucide-react'

interface NavbarProps {
  onOpenResume: () => void
}

const NAV_ITEMS = [
  { label: 'Systems', href: '#systems' },
  { label: 'Principles', href: '#principles' },
  { label: 'Stack', href: '#stack' },
  { label: 'Background', href: '#background' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({ onOpenResume }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/8 bg-[#0B0E14]/82 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 font-mono text-sm font-medium text-slate-100 transition hover:text-emerald-300"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-emerald-500/35 bg-emerald-500/10 text-emerald-400">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <span>sreeraj.ops</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-400 transition hover:text-slate-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-3 py-2 font-mono text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20 active:translate-y-px sm:gap-2 sm:px-3.5"
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="sm:hidden">Resume</span>
            <span className="hidden sm:inline">Resume / PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:bg-white/5 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/8 bg-[#0D1119] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
