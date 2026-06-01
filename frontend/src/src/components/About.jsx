import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { fadeUp } from '../animations/motion';
import ProfileAvatar from './ProfileAvatar';

export default function About({ onOpenProfile }) {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="A MERN stack developer building polished digital experiences."
          description="I enjoy crafting scalable web applications with thoughtful UI, reliable backend logic, and a recruiter-friendly product story."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="glass-card relative overflow-hidden rounded-[2rem] p-4"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.26),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.18),transparent_30%)]" />
            <ProfileAvatar onOpenProfile={onOpenProfile} sizeClassName="aspect-square w-full max-w-[20rem]" />
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-[2rem] p-6 sm:p-8">
              <p className="text-sm leading-7 text-slate-300 sm:text-base">
                I'm Rutuja Jadhav, a MERN Stack Developer passionate about building scalable web
                applications, elegant interfaces, and useful digital products that create real
                impact. I'm especially interested in AI-driven experiences and data analytics
                workflows that make software feel intelligent and meaningful.
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                My approach blends clean architecture, responsive design, and modern motion so the
                final experience feels premium without losing performance or accessibility.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ['MERN', 'Stack Focus'],
                ['AI', 'Curious Builder'],
                ['Analytics', 'Problem Solver']
              ].map(([title, subtitle]) => (
                <div key={title} className="glass-card rounded-2xl p-5">
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.28em] text-slate-400">
                    {subtitle}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
