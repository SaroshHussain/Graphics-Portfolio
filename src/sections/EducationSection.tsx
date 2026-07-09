import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { education } from '../data/profile'

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading eyebrow="Education" title="Academic foundation" description="Formal training that supports both engineering and design discipline." />

        <div className="grid gap-4 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.degree} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-lg font-semibold text-white">{item.degree}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.institution}</p>
              <p className="mt-1 text-sm text-slate-400">{item.year}</p>
              <p className="mt-3 text-sm text-slate-300">{item.details}</p>
            </article>
          ))}
        </div>
      </SectionContainer>
    </section>
  )
}
