import { motion } from 'framer-motion'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { projectHighlights } from '../data/profile'

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Projects"
          title="Featured product and design projects"
          description="Selected work adapted from your resume and presented as premium project cards."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projectHighlights.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="rounded-2xl border border-white/10 bg-slate-900/45 p-6"
            >
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-sky-300/35 bg-sky-300/10 px-3 py-1 text-xs text-sky-100">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-3">
                <a
                  href={project.githubUrl || '#'}
                  className="rounded-xl border border-white/20 px-4 py-2 text-sm text-slate-200 hover:border-violet-300/35"
                >
                  GitHub
                </a>
                <a
                  href={project.liveUrl || '#'}
                  className="rounded-xl border border-white/20 px-4 py-2 text-sm text-slate-200 hover:border-sky-300/35"
                >
                  Live Demo
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </SectionContainer>
    </section>
  )
}
