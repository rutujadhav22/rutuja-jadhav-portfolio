import { socialLinks } from '../constants/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="section-shell flex flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="text-sm text-slate-400">Built with React & Tailwind</p>
        <div className="flex items-center gap-4">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:-translate-y-1 hover:scale-[1.05] hover:border-white/20 hover:text-white hover:shadow-glow"
                aria-label={`Open ${social.label}`}
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
