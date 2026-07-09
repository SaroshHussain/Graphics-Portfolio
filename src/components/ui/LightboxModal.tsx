import { AnimatePresence, motion } from 'framer-motion'

type LightboxModalProps = {
  isOpen: boolean
  src: string
  title: string
  onClose: () => void
}

export function LightboxModal({ isOpen, src, title, onClose }: LightboxModalProps) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
          onClick={onClose}
          aria-modal="true"
          role="dialog"
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-sm text-white"
            onClick={onClose}
          >
            Close
          </button>
          <motion.figure
            initial={{ scale: 0.94, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="max-h-[90vh] max-w-6xl overflow-hidden rounded-2xl border border-white/20 bg-slate-950/95"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={src} alt={title} className="max-h-[82vh] w-full object-contain" loading="eager" />
            <figcaption className="border-t border-white/10 px-5 py-3 text-sm text-slate-300">{title}</figcaption>
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
