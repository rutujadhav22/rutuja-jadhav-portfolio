import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { experience } from '../constants/portfolio';
import { fadeUp } from '../animations/motion';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Timeline highlights from internship work."
          description="A compact timeline keeps the section recruiter-friendly while still showing the scope of real-world contribution."
        />

        <div className="mt-14 space-y-6">
          {experience.map((item, index) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="relative pl-8"
            >
              <div className="absolute left-2 top-0 h-full w-px bg-gradient-to-b from-violet-500 via-cyan-400 to-transparent" />
              <div className="absolute left-0 top-2 h-5 w-5 rounded-full border border-cyan-300/40 bg-ink-950 shadow-glow" />
              <div className="glass-card rounded-[1.75rem] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm uppercase tracking-[0.32em] text-cyan-300">
                      {item.period}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {index + 1}
                  </span>
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-300">{item.summary}</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
