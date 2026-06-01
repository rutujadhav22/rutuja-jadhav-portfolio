import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Maximize2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects } from '../constants/portfolio';
import { fadeUp, stagger, cardHover } from '../animations/motion';
import ProjectModal from './ProjectModal';

function ProjectVisual({ accent, title }) {
  return (
    <div className={`relative h-52 overflow-hidden rounded-[1.5rem] bg-gradient-to-br ${accent}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.36),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.16),transparent_28%)]" />
      <div className="absolute inset-0 opacity-70">
        <div className="absolute left-6 top-6 h-20 w-20 rounded-full border border-white/30" />
        <div className="absolute right-8 top-12 h-32 w-32 rounded-full border border-white/15" />
        <div className="absolute bottom-7 left-1/3 h-16 w-16 rounded-full bg-white/20 blur-[2px]" />
      </div>
      <div className="absolute bottom-4 left-4 right-4">
        <p className="text-xs uppercase tracking-[0.32em] text-white/80">Project preview</p>
        <h3 className="mt-2 max-w-[220px] text-2xl font-semibold leading-tight text-white">
          {title}
        </h3>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Premium project stories with recruiter-friendly clarity."
          description="Each card blends a visual preview, tech stack badges, and motion-enhanced actions. Click a card for more detail."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.article
              key={project.id}
              variants={cardHover}
              initial="rest"
              whileHover="hover"
              className="glass-card group cursor-pointer rounded-[1.8rem] p-4"
              onClick={() => setSelectedProject(project)}
            >
              <ProjectVisual accent={project.accent} title={project.title} />
              <div className="p-2 pt-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{project.summary}</p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition group-hover:text-white">
                    <Maximize2 size={16} />
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white transition hover:border-white/20 hover:bg-white/10"
                >
                    <Github size={16} /> GitHub
                  </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-950 transition hover:scale-[1.01]"
                >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
