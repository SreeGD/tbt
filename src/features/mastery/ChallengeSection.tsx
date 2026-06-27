import { useState } from 'react'
import confetti from 'canvas-confetti'
import type { Technique } from '../../types'
import { getColors } from '../../lib/colors'
import { useProgress } from '../../context/ProgressContext'
import { useStreak } from '../../context/StreakContext'

type Props = { technique: Technique; onXP: (xp: number) => void; onMastered: () => void }

export function ChallengeSection({ technique, onXP, onMastered }: Props) {
  const { completeChallenge, getProgress } = useProgress()
  const { recordActivity } = useStreak()
  const c = getColors(technique.color)
  const p = getProgress(technique.id)
  const [done, setDone] = useState(p.challengeDone)

  function handleDone() {
    if (done) return
    setDone(true)
    const xp = completeChallenge(technique.id)
    if (xp > 0) onXP(xp)
    recordActivity()
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.7 } })
    const newP = { ...p, challengeDone: true }
    if (newP.lessonRead && newP.quizPassed && newP.reflectionSaved) {
      setTimeout(onMastered, 400)
    }
  }

  return (
    <div className="px-5 py-6">
      <h2 className="text-lg font-black text-gray-900 mb-2">🎯 The Move</h2>
      <p className="text-sm text-gray-500 mb-1">Your challenge for today:</p>
      <div className={`${c.bgLight} border ${c.border} rounded-2xl p-4 mb-5`}>
        <p className={`text-sm font-bold ${c.textDark} leading-relaxed`}>{technique.challenge}</p>
      </div>
      {done ? (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center">
          <p className="text-2xl mb-1">🔥</p>
          <p className="font-black text-green-700">Done! +70 XP earned.</p>
        </div>
      ) : (
        <button
          onClick={handleDone}
          className={`w-full ${c.bg} ${c.bgHover} text-white font-black py-4 rounded-2xl text-lg transition-all active:scale-95 shadow-lg`}
        >
          I Did It! +70 XP 🔥
        </button>
      )}
    </div>
  )
}
