import type { PropsWithChildren } from 'react'
import { useLenisScroll } from '../hooks/useLenisScroll'

export function MainLayout({ children }: PropsWithChildren) {
  useLenisScroll()

  return (
    <div className="relative min-h-screen overflow-x-clip bg-slate-950 text-slate-100 antialiased">
      <div
        className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_15%_20%,rgba(56,189,248,0.16),transparent_38%),radial-gradient(circle_at_85%_80%,rgba(20,184,166,0.14),transparent_36%),linear-gradient(160deg,#020617_0%,#020617_35%,#030712_100%)]"
        aria-hidden="true"
      />
      {children}
    </div>
  )
}
