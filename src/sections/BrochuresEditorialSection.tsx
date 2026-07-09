import { motion } from 'framer-motion'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { brochures } from '../data/portfolio'

export function BrochuresEditorialSection() {
  return (
    <section id="brochures" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Brochures"
          title="Editorial narratives through layered page composition"
          description="Presented with publication-inspired rhythm, resembling premium magazine spreads."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {brochures.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-[45vh] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </SectionContainer>
    </section>
  )
}
