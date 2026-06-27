import { useEffect } from 'react'
import { motion } from 'framer-motion'
import type { Technique } from '../../types'
import { getColors } from '../../lib/colors'

type Props = { technique: Technique; onDismiss: () => void }

export function MasteryBadgeOverlay({ technique, onDismiss }: Props) {
  const c = getColors(technique.color)

  useEffect(() => {
    const t = setTimeout(onDismiss, 3500)
    return () => clearTimeout(t)
  }, [onDismiss])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onDismiss}
      className={`fixed inset-0 z-50 ${c.bg} flex flex-col items-center justify-center text-white cursor-pointer`}
    >
      <motion.div
        initial={{ scale: 0.5, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', bounce: 0.6 }}
        className="text-center px-8"
      >
        <div className="text-8xl mb-4">⭐</div>
        <h1 className="text-3xl font-black leading-tight mb-2">YOU MASTERED</h1>
        <h2 className="text-4xl font-black mb-6">{technique.name}!</h2>
        <div className="text-6xl mb-4">{technique.icon}</div>
        <p className="text-white/70 text-sm">Tap to continue</p>
      </motion.div>
    </motion.div>
  )
}
