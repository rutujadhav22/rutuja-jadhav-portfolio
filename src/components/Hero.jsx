import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import useTypingEffect from '../hooks/useTypingEffect';
import { typingWords } from '../constants/portfolio';
import ProfileAvatar from './ProfileAvatar';
import ResumeButton from './ResumeButton';

export default function Hero({ onOpenProfile }) {
  const typedText = useTypingEffect(typingWords);

  return (
    <section id="home" className="relative overflow-hidden pt-10">
      <div className="section-shell grid min-h-[calc(100vh-5rem)] items-center gap-14 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:py-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10 max-w-3xl"
        >
          <p className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium tracking-[0.32em] text-cyan-300">
            AVAILABLE FOR OPPORTUNITIES
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            <span className="block text-white">Hi, I'm</span>
            <span className="block text-gradient">Rutuja Jadhav</span>
          </h1>
          <div className="mt-6 h-16">
            <p className="text-xl font-semibold text-slate-200 sm:text-2xl">Full Stack Developer</p>
            <p className="mt-2 text-sm text-cyan-300 sm:text-base">
              {typedText}
              <span className="ml-1 inline-block h-5 w-[2px] translate-y-1 bg-cyan-300" />
            </p>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            I design and build polished MERN stack experiences that feel premium, load fast, and
            make recruiters instantly understand the value behind every project.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition hover:scale-[1.02]"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <ResumeButton className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10 hover:scale-[1.02]" />
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/40 hover:bg-cyan-300/15"
            >
              <Mail size={16} /> Contact Me
            </a>
          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.12 }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="absolute -left-6 top-10 h-24 w-24 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute -right-4 bottom-12 h-28 w-28 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="glass-card relative overflow-hidden rounded-[2rem] p-4 sm:p-5">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.09),transparent_42%,rgba(255,255,255,0.05))]" />
            <ProfileAvatar onOpenProfile={onOpenProfile} sizeClassName="aspect-square w-full max-w-[22rem]" />
            <div className="relative mt-4 grid grid-cols-2 gap-3">
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Focus</p>
                <p className="mt-2 text-sm font-semibold text-white">Modern Web Apps</p>
              </div>
              <div className="glass-card rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Interest</p>
                <p className="mt-2 text-sm font-semibold text-white">AI + Analytics</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
