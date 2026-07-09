import { motion } from 'framer-motion'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { uiUxCaseStudies } from '../data/portfolio'

export function UiUxSection() {
  return (
    <section id="ui-ux" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="UI / UX"
          title="Product design case studies with system-level thinking"
          description="A dedicated interface-design showcase with multi-screen narratives, flows, and prototype-ready structure."
        />

        <div className="grid gap-10">
          {uiUxCaseStudies.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/60 to-slate-950/75 p-6 shadow-[0_28px_65px_rgba(2,6,23,0.45)] sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 max-w-2xl text-sm text-slate-300">{project.summary}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.chips.map((chip) => (
                    <span key={chip} className="rounded-full border border-violet-300/35 bg-violet-400/10 px-3 py-1 text-xs text-violet-100">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex snap-x gap-4 overflow-x-auto pb-2">
                {project.images.map((image, imageIndex) => (
                  <figure
                    key={image + imageIndex}
                    className="min-w-[74%] snap-center overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 sm:min-w-[44%] lg:min-w-[30%]"
                  >
                    <img src={image} alt={`${project.title} screen ${imageIndex + 1}`} loading="lazy" className="h-[36vh] w-full object-cover" />
                  </figure>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </SectionContainer>
    </section>
  )
}
