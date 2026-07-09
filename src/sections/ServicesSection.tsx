import { motion } from 'framer-motion'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { services } from '../data/profile'

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Services"
          title="Creative services for ambitious brands"
          description="Strategic design and execution support across identity, campaigns, and product interfaces."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="rounded-2xl border border-white/10 bg-slate-900/40 p-6"
            >
              <h3 className="text-lg font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{service.description}</p>
            </motion.article>
          ))}
        </div>
      </SectionContainer>
    </section>
  )
}
