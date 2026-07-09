import { motion } from 'framer-motion'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { cardsCollection } from '../data/portfolio'

export function CardsCollectionSection() {
  return (
    <section id="cards" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Cards"
          title="Premium card collection with layered depth"
          description="Designed for invitation, business, greeting, promotional, and custom card formats with easy future expansion."
        />

        <div className="relative mx-auto max-w-4xl py-8">
          {cardsCollection.map((item) => (
            <motion.div key={item.id} whileHover={{ y: -8, rotate: -0.4 }} transition={{ duration: 0.4 }} className="relative">
              <div className="pointer-events-none absolute -left-4 top-4 h-full w-full rounded-3xl border border-violet-300/15 bg-violet-400/10 blur-sm" />
              <article className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900/45 p-5 shadow-[0_20px_55px_rgba(2,6,23,0.45)] backdrop-blur-lg sm:p-7">
                <img src={item.image} alt={item.title} loading="lazy" className="h-[34vh] w-full rounded-2xl object-cover sm:h-[44vh]" />
                <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags?.map((tag) => (
                    <span key={tag} className="rounded-full border border-sky-300/35 bg-sky-300/10 px-3 py-1 text-xs text-sky-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </SectionContainer>
    </section>
  )
}
