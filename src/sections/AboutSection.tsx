import { useRef } from 'react'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { education, profile } from '../data/profile'
import { useGsapReveal } from '../hooks/useGsapReveal'

export function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  useGsapReveal(ref)

  return (
    <section id="about" ref={ref} className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="About"
          title="A software-engineering mindset with a designer's eye for narrative."
          description="My work combines strategic structure, premium aesthetics, and conversion-focused design execution."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <article data-reveal className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
            <h3 className="text-lg font-semibold text-white">Professional Intro</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{profile.objective}</p>
          </article>

          <article data-reveal className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
            <h3 className="text-lg font-semibold text-white">Education</h3>
            {education.map((item) => (
              <div key={item.degree} className="mt-3 text-sm text-slate-300">
                <p className="font-medium text-slate-100">{item.degree}</p>
                <p>{item.institution}</p>
                <p>{item.year}</p>
              </div>
            ))}
          </article>

          <article data-reveal className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
            <h3 className="text-lg font-semibold text-white">Career Direction</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              I am building a long-term practice at the intersection of brand design, visual systems, and frontend product execution.
            </p>
          </article>
        </div>
      </SectionContainer>
    </section>
  )
}
