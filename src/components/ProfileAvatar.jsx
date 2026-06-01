import { motion } from 'framer-motion';
import { useState } from 'react';
import profilePic from '../assets/profile/profile.jpg';

export default function ProfileAvatar({ onOpenProfile, sizeClassName = 'h-72 w-72' }) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onOpenProfile}
      whileHover={{ scale: 1.03, y: -3 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`group relative mx-auto overflow-hidden rounded-full border border-white/15 bg-white/5 p-2 shadow-glass ${sizeClassName}`}
      aria-label="Open profile details"
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-400 opacity-70 blur-xl transition duration-300 group-hover:opacity-100" />
      <div className="absolute inset-[2px] rounded-full bg-gradient-to-br from-violet-500/40 via-white/10 to-cyan-400/40" />
      <div className="relative h-full w-full overflow-hidden rounded-full border border-white/15 bg-slate-900">
        {imageError ? (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.35),transparent_35%),linear-gradient(135deg,#111827,#0f172a)]">
            <div className="text-center">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-white/10 text-4xl font-semibold text-white">
                RJ
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.4em] text-slate-300">
                Rutuja Jadhav
              </p>
            </div>
          </div>
        ) : (
          <img
            src={profilePic}
            alt="Rutuja Jadhav profile portrait"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        )}
      </div>
    </motion.button>
  );
}
