import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { HiBars3BottomRight, HiXMark } from 'react-icons/hi2'
import { cn } from '../../utils/cn'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrollProgress } from '../../hooks/useScrollProgress'

export type NavItem = {
  id: string
  label: string
}

type FloatingNavProps = {
  items: NavItem[]
}

export function FloatingNav({ items }: FloatingNavProps) {
  const [isOpen, setIsOpen] = useState(false)
  const active = useActiveSection(items.map((item) => item.id))
  const progress = useScrollProgress()

  const activeLabel = useMemo(
    () => items.find((item) => item.id === active)?.label ?? items[0]?.label ?? 'Hero',
    [active, items],
  )

  return (
    <>
      <div className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/15 bg-slate-900/55 px-4 py-3 shadow-[0_16px_45px_rgba(2,6,23,0.45)] backdrop-blur-xl sm:px-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-sky-400 font-display text-xs font-bold text-white">
              SH
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Active</p>
              <p className="text-sm font-semibold text-slate-100">{activeLabel}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  'relative rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white',
                  active === item.id ? 'text-white' : '',
                )}
              >
                {active === item.id ? (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 -z-10 rounded-xl border border-violet-300/35 bg-violet-300/10"
                    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                  />
                ) : null}
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white lg:hidden"
            onClick={() => setIsOpen((value) => !value)}
            aria-label="Toggle menu"
          >
            {isOpen ? <HiXMark className="h-5 w-5" /> : <HiBars3BottomRight className="h-5 w-5" />}
          </button>
        </div>

        <div className="mx-auto mt-2 h-1.5 max-w-7xl overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full bg-gradient-to-r from-violet-400 to-sky-400" style={{ scaleX: progress, transformOrigin: 'left center' }} />
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : -10, pointerEvents: isOpen ? 'auto' : 'none' }}
        transition={{ duration: 0.25 }}
        className="fixed left-4 right-4 top-[5.4rem] z-40 rounded-2xl border border-white/15 bg-slate-900/92 p-3 shadow-[0_22px_55px_rgba(2,6,23,0.6)] backdrop-blur-xl lg:hidden"
      >
        <nav className="grid gap-2" aria-label="Mobile navigation">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setIsOpen(false)}
              className={cn(
                'rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white',
                active === item.id ? 'bg-violet-300/12 text-white' : '',
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </motion.div>
    </>
  )
}
