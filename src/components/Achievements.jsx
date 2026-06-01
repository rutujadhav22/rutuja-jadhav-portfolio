import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { achievements } from '../constants/portfolio';
import AnimatedCounter from './AnimatedCounter';
import { fadeUp, stagger } from '../animations/motion';

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Achievements"
          title="Small proof points that build trust fast."
          description="Counters and cards create visual momentum without overwhelming the reader."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-14 grid gap-5 md:grid-cols-3"
        >
          {achievements.map((item) => (
            <motion.article
              key={item.label}
              variants={fadeUp}
              className="glass-card rounded-[1.75rem] p-6"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
              <p className="mt-4 font-display text-5xl font-semibold text-white">
                <AnimatedCounter value={item.value} />
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            'Built polished certification-ready projects.',
            'Completed internship offer letter recognition.',
            'Participated in hackathon-style and coding milestones.'
          ].map((item) => (
            <div key={item} className="glass-card rounded-2xl p-5 text-sm text-slate-200">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
