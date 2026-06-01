import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-20 w-20">
          <motion.div
            className="absolute inset-0 rounded-full border border-white/10"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-2 rounded-full border border-cyan-400/40"
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
          />
          <div className="absolute inset-[22px] rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 shadow-glow" />
        </div>
        <div className="w-48">
          <div className="loader-line h-1 rounded-full" />
        </div>
        <p className="text-sm tracking-[0.35em] text-slate-400">LOADING PORTFOLIO</p>
      </div>
    </motion.div>
  );
}
