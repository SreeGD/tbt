import { motion, AnimatePresence } from 'framer-motion'

type Props = { xp: number; visible: boolean }

export function XPPopup({ xp, visible }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 0, scale: 0.8 }}
          animate={{ opacity: 1, y: -40, scale: 1 }}
          exit={{ opacity: 0, y: -70, scale: 0.8 }}
          transition={{ duration: 0.6 }}
          className="fixed bottom-24 right-6 z-50 bg-yellow-400 text-yellow-900 font-black text-xl px-4 py-2 rounded-full shadow-lg pointer-events-none"
        >
          +{xp} XP ⚡
        </motion.div>
      )}
    </AnimatePresence>
  )
}
