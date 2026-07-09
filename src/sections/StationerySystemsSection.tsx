import { motion } from 'framer-motion'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { stationery } from '../data/portfolio'

export function StationerySystemsSection() {
  return (
    <section id="stationery" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Stationery"
          title="Brand systems translated into physical touchpoints"
          description="Each case appears as a complete stationery ecosystem, not isolated objects."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {stationery.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.07 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/45 shadow-[0_20px_50px_rgba(2,6,23,0.35)] lg:col-span-4"
            >
              <img src={item.image} alt={item.title} loading="lazy" className="h-[33vh] w-full object-cover" />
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
