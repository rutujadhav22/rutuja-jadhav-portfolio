import { useState } from 'react';
import profilePic from '../assets/profile/profile.jpg';

export default function ProfileModal({ open, onClose }) {
  const [imageError, setImageError] = useState(false);

  if (!open) return null;

  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true" aria-label="Profile details">
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-400 p-5">
            <div className="rounded-[1.5rem] border border-white/20 bg-white/10 p-3 backdrop-blur-xl">
              {imageError ? (
                <div className="flex min-h-[18rem] items-center justify-center rounded-[1.25rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),transparent_30%),linear-gradient(135deg,#111827,#0f172a)]">
                  <div className="text-center">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/10 text-3xl font-semibold text-white">
                      RJ
                    </div>
                    <p className="mt-4 text-xs uppercase tracking-[0.4em] text-white/80">
                      Rutuja Jadhav
                    </p>
                  </div>
                </div>
              ) : (
                <img
                  src={profilePic}
                  alt="Rutuja Jadhav portrait"
                  className="w-full rounded-[1.25rem] object-cover"
                  onError={() => setImageError(true)}
                />
              )}
            </div>
          </div>
          <div className="modal-body">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">Profile</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">Rutuja Jadhav</h2>
                <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-400">
                  Full Stack Developer
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
              >
                Close
              </button>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              MERN stack developer focused on scalable web apps, polished UI, AI-driven features,
              and data analytics friendly products.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ['Focus', 'Modern Web Apps'],
                ['Interest', 'AI + Analytics'],
                ['Style', 'Premium UI']
              ].map(([label, value]) => (
                <div key={label} className="glass rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{label}</p>
                  <p className="mt-2 text-sm font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                className="btn primary"
                href="https://github.com/rutujadhav22"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="btn"
                href="https://www.linkedin.com/in/rutuja-jadhav-151402357/?skipRedirect=true"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a className="btn accent" href="#contact">
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
