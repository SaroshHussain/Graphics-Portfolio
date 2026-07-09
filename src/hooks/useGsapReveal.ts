import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGsapReveal(
  ref: RefObject<HTMLElement | null>,
  selector = '[data-reveal]',
  y = 56,
) {
  useLayoutEffect(() => {
    if (!ref.current) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        selector,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    }, ref)

    return () => ctx.revert()
  }, [ref, selector, y])
}
