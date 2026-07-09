import { motion } from 'framer-motion'
import { useState } from 'react'
import { LightboxModal } from '../components/ui/LightboxModal'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { flyers } from '../data/portfolio'

export function FlyersExhibitionSection() {
  const [selected, setSelected] = useState<{ src: string; title: string } | null>(null)

  return (
    <section id="flyers" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Flyers"
          title="Museum-style poster exhibition"
          description="Large-format pieces are displayed as spotlight works with cinematic framing."
        />

        <div className="grid gap-8">
          {flyers.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40"
            >
              <button type="button" onClick={() => setSelected({ src: item.image, title: item.title })} className="block w-full">
                <img src={item.image} alt={item.title} loading="lazy" className="h-[40vh] w-full object-cover transition duration-500 group-hover:scale-[1.02] md:h-[56vh]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.66)_70%)]" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm text-slate-200/90">{item.description}</p>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </SectionContainer>

      <LightboxModal
        isOpen={Boolean(selected)}
        src={selected?.src ?? ''}
        title={selected?.title ?? ''}
        onClose={() => setSelected(null)}
      />
    </section>
  )
}
