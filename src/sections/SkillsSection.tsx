import { motion } from 'framer-motion'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { skills } from '../data/profile'

const categories = [
  { label: 'Programming', items: skills.programming },
  { label: 'Frontend', items: skills.frontend },
  { label: 'Graphic Design', items: skills.graphicDesign },
  { label: 'Tools', items: skills.tools },
  { label: 'Software', items: skills.software },
]

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Skills"
          title="Capabilities across design systems and frontend craft"
          description="Structured skill categories with polished visual rhythm and interaction feedback."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <motion.article
              key={category.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: index * 0.07 }}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-5 shadow-[0_16px_45px_rgba(2,6,23,0.25)] backdrop-blur-xl"
            >
              <h3 className="text-lg font-semibold text-white">{category.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-violet-300/30 bg-violet-300/10 px-3 py-1 text-xs font-medium text-violet-100"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </SectionContainer>
    </section>
  )
}
