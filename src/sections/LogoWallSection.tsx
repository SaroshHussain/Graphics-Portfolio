import { motion } from 'framer-motion'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { logos } from '../data/portfolio'

export function LogoWallSection() {
  return (
    <section id="logos" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Logos"
          title="An elegant identity wall"
          description="Minimal, spacious, and crafted for visual clarity."
          align="center"
        />

        <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/[0.02] p-6 shadow-[0_28px_70px_rgba(2,6,23,0.5)]">
          {logos.map((item) => (
            <motion.figure
              key={item.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50"
            >
              <img src={item.image} alt={item.title} loading="lazy" className="h-auto w-full object-cover" />
              <figcaption className="flex items-center justify-between border-t border-white/10 px-5 py-4 text-sm text-slate-300">
                <span>{item.title}</span>
                <span className="text-xs uppercase tracking-[0.18em] text-violet-200">Identity</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </SectionContainer>
    </section>
  )
}
