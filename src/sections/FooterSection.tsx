import { profile } from '../data/profile'

export function FooterSection() {
  return (
    <footer id="footer" className="border-t border-white/10 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>Crafted as a premium digital design exhibition.</p>
      </div>
    </footer>
  )
}
