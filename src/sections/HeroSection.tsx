import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import { SectionContainer } from '../components/ui/SectionContainer'
import { profile } from '../data/profile'

const HeroAtmosphere = lazy(() =>
  import('../components/three/HeroAtmosphere').then((mod) => ({ default: mod.HeroAtmosphere })),
)

export function HeroSection() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % profile.rotatingTitles.length)
    }, 2400)

    return () => window.clearInterval(timer)
  }, [])

  const currentTitle = profile.rotatingTitles[index]

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative isolate min-h-screen overflow-hidden border-b border-white/10 pb-20 pt-36 sm:pt-40"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-80">
        <Suspense fallback={null}>
          <HeroAtmosphere />
        </Suspense>
      </div>

      <div className="pointer-events-none absolute inset-0 -z-[5] bg-[radial-gradient(circle_at_20%_15%,rgba(139,92,246,0.28),transparent_32%),radial-gradient(circle_at_78%_45%,rgba(56,189,248,0.24),transparent_35%),linear-gradient(170deg,rgba(2,6,23,0.96),rgba(2,6,23,0.7)_40%,rgba(2,6,23,0.98))]" />

      <SectionContainer>
        <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex rounded-full border border-violet-300/35 bg-violet-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-violet-100"
            >
              Digital Design Exhibition
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.02] text-white sm:text-5xl lg:text-7xl"
            >
              {profile.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.16 }}
              className="mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl"
            >
              <span className="text-slate-200">I am a </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentTitle}
                  initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
                  transition={{ duration: 0.5 }}
                  className="inline-block bg-gradient-to-r from-violet-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent"
                >
                  {currentTitle}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.28 }}
              className="mt-8 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {profile.shortSummary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <a
                href="#social-media"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(99,102,241,0.45)] transition hover:shadow-[0_16px_42px_rgba(56,189,248,0.38)]"
              >
                Explore Signature Work
                <span className="transition-transform group-hover:translate-x-0.5">-&gt;</span>
              </a>
              <a
                href="#contact"
                className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-violet-300/45 hover:bg-violet-300/10"
              >
                Start a Collaboration
              </a>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="rounded-3xl border border-white/15 bg-slate-900/40 p-6 shadow-[0_26px_60px_rgba(2,6,23,0.48)] backdrop-blur-2xl"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Creative Focus</p>
            <p className="mt-4 text-lg font-semibold text-white">{profile.title}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{profile.objective}</p>
            <div className="mt-6 grid gap-3 text-sm text-slate-300">
              <p>Email: {profile.contact.email}</p>
              <p>Phone: {profile.contact.phone}</p>
              <a
                href={profile.contact.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sky-300 transition hover:text-sky-200"
              >
                Portfolio Archive
              </a>
            </div>
          </motion.aside>
        </div>
      </SectionContainer>
    </section>
  )
}
