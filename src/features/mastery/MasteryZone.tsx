import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Technique } from '../../types'
import { getColors } from '../../lib/colors'
import { useProgress } from '../../context/ProgressContext'
import { QuizSection } from './QuizSection'
import { ReflectionSection } from './ReflectionSection'
import { ChallengeSection } from './ChallengeSection'
import { MasteryBadgeOverlay } from './MasteryBadgeOverlay'

type Props = { technique: Technique; onXP: (xp: number) => void }

export function MasteryZone({ technique, onXP }: Props) {
  const { getProgress } = useProgress()
  const p = getProgress(technique.id)
  const c = getColors(technique.color)
  const [showBadge, setShowBadge] = useState(false)

  const steps = [
    { key: 'quiz', label: '🧠 Brain Check', done: p.quizPassed },
    { key: 'reflect', label: '💬 Your Take', done: p.reflectionSaved },
    { key: 'challenge', label: '🎯 The Move', done: p.challengeDone },
  ]

  return (
    <div className="border-t-4 border-gray-100">
      <div className={`${c.bgLight} px-5 py-4`}>
        <h2 className="font-black text-gray-900 text-sm uppercase tracking-widest mb-3">Mastery Zone</h2>
        <div className="flex gap-3">
          {steps.map(s => (
            <div key={s.key} className="flex items-center gap-1 text-xs font-bold">
              <span>{s.done ? '✅' : '⬜'}</span>
              <span className={s.done ? 'text-gray-600' : 'text-gray-400'}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <QuizSection technique={technique} onXP={onXP} />
      <div className="h-px bg-gray-100" />
      <ReflectionSection technique={technique} onXP={onXP} />
      <div className="h-px bg-gray-100" />
      <ChallengeSection technique={technique} onXP={onXP} onMastered={() => setShowBadge(true)} />

      <AnimatePresence>
        {showBadge && (
          <MasteryBadgeOverlay technique={technique} onDismiss={() => setShowBadge(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}
