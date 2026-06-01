import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { navLinks } from '../constants/portfolio';
import ResumeButton from './ResumeButton';

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-[60] border-b border-white/5 bg-ink-950/75 backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 font-display text-sm font-semibold text-white shadow-glow">
            RJ
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Rutuja Jadhav</p>
            <p className="text-xs tracking-[0.28em] text-slate-400">FULL STACK DEVELOPER</p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <ResumeButton className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-950 transition hover:scale-[1.02] sm:inline-flex sm:items-center sm:gap-2" />
          <button
            type="button"
            className="glass-card inline-flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/5 bg-ink-950/95 lg:hidden">
          <div className="section-shell flex flex-col gap-3 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
