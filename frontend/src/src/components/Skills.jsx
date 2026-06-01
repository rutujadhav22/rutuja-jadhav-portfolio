import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { skills } from '../constants/portfolio';
import { fadeUp, stagger } from '../animations/motion';

const progressMap = {
  Frontend: 96,
  Backend: 88,
  Database: 84,
  Tools: 92
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="A balanced stack built for modern product delivery."
          description="Each skill group is presented as a polished card with motion, premium gradients, and enough hierarchy for recruiters to scan quickly."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.16 }}
          className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
        >
          {Object.entries(skills).map(([category, items]) => (
            <motion.article
              key={category}
              variants={fadeUp}
              className="glass-card rounded-[1.75rem] p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-white">{category}</h3>
                <span className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                  {progressMap[category]}%
                </span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/8">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progressMap[category]}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
