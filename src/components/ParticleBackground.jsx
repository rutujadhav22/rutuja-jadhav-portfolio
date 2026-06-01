import { motion } from 'framer-motion';

const particles = [
  { className: 'left-[8%] top-[18%] h-32 w-32 bg-violet-500/20' },
  { className: 'left-[72%] top-[12%] h-40 w-40 bg-sky-500/20' },
  { className: 'left-[82%] top-[58%] h-28 w-28 bg-fuchsia-500/20' },
  { className: 'left-[16%] top-[72%] h-24 w-24 bg-cyan-500/20' },
  { className: 'left-[46%] top-[36%] h-36 w-36 bg-indigo-500/18' }
];

export default function ParticleBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-aurora opacity-95" />
      <div className="noise-overlay absolute inset-0 opacity-[0.07]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_40%)] opacity-40" />
      {particles.map((particle, index) => (
        <motion.span
          key={particle.className}
          className={`absolute rounded-full blur-3xl ${particle.className}`}
          animate={{ y: [0, -18, 0], x: [0, 8, 0] }}
          transition={{ duration: 10 + index * 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
