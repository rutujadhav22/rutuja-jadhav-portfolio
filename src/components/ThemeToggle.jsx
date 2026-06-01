import { MoonStar, SunMedium } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="glass-card inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-slate-200 transition hover:border-white/20 hover:text-white"
      aria-label="Toggle color theme"
    >
      {theme === 'dark' ? <SunMedium size={16} /> : <MoonStar size={16} />}
      <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  );
}
