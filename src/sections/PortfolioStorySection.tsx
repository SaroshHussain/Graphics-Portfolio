import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionContainer } from '../components/ui/SectionContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { socialMediaPosts } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

export function PortfolioStorySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!sectionRef.current || !trackRef.current) {
      return
    }

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current
      const section = sectionRef.current

      if (!track || !section) {
        return
      }

      const shift = Math.max(0, track.scrollWidth - window.innerWidth + 120)

      const tween = gsap.to(track, {
        x: -shift,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top+=82',
          end: () => `+=${shift + window.innerHeight * 0.6}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })

      return () => {
        tween.kill()
      }
    })

    return () => {
      mm.revert()
    }
  }, [])

  return (
    <section id="story" ref={sectionRef} className="relative py-24 sm:py-28">
      <SectionContainer>
        <SectionHeading
          eyebrow="Scroll Story"
          title="Campaign journeys in a cinematic horizontal reel"
          description="A museum-like horizontal chapter for campaign evolution and visual rhythm."
        />
      </SectionContainer>

      <div ref={trackRef} className="flex gap-5 px-4 sm:px-6 lg:w-max lg:px-16">
        {socialMediaPosts.map((item) => (
          <article
            key={item.id}
            className="w-[82vw] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 shadow-[0_20px_60px_rgba(2,6,23,0.5)] sm:w-[56vw] lg:w-[38vw]"
          >
            <img src={item.image} alt={item.title} loading="lazy" className="h-[45vh] w-full object-cover sm:h-[56vh]" />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
