import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { LightboxModal } from '../components/ui/LightboxModal'
import { socialMediaPosts } from '../data/portfolio'
import { cn } from '../utils/cn'

const filters = ['All', 'Real Estate', 'Travel', 'Nutrition', 'Marketing', 'Insurance', 'Event', 'Agency']

export function SocialMediaShowcaseSection() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<{ src: string; title: string } | null>(null)

  const items = useMemo(() => {
    if (filter === 'All') {
      return socialMediaPosts
    }

    return socialMediaPosts.filter((item) => item.tags?.includes(filter))
  }, [filter])

  return (
    <section id="social-media" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Signature"
          title="Social campaign stories with immersive art direction"
          description="This section is designed as the hero gallery experience: layered, interactive, and campaign-driven."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                'rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition',
                filter === item
                  ? 'border-violet-300/55 bg-violet-300/15 text-violet-100'
                  : 'border-white/15 bg-white/[0.03] text-slate-300 hover:border-violet-300/35 hover:text-white',
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.04 }}
              className="mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-slate-900/45 shadow-[0_20px_44px_rgba(2,6,23,0.35)]"
            >
              <button
                type="button"
                onClick={() => setSelected({ src: item.image, title: item.title })}
                className="group relative block w-full text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-auto w-full transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-200/85">{item.description}</p>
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
