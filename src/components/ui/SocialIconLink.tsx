import { motion } from 'framer-motion'
import type { SocialLink } from '../../data/hero'

type SocialIconLinkProps = {
  link: SocialLink
}

export function SocialIconLink({ link }: SocialIconLinkProps) {
  const Icon = link.icon

  return (
    <motion.a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      aria-label={link.name}
      whileHover={{ y: -4, scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="group inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 backdrop-blur-md transition-colors hover:border-cyan-300/50 hover:text-white"
    >
      <Icon className="h-5 w-5 transition-transform group-hover:rotate-3" />
    </motion.a>
  )
}
