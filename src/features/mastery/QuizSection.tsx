import { useState } from 'react'
import type { Technique } from '../../types'
import { getColors } from '../../lib/colors'
import { useProgress } from '../../context/ProgressContext'

type Props = { technique: Technique; onXP: (xp: number) => void }

export function QuizSection({ technique, onXP }: Props) {
  const { recordQuiz, getProgress } = useProgress()
  const p = getProgress(technique.id)
  const c = getColors(technique.color)

  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<(number | null)[]>(Array(4).fill(null))
  const [done, setDone] = useState(p.quizPassed)
  const [lastScore, setLastScore] = useState<number | null>(p.quizScore)

  const q = technique.quiz[current]

  function handleSelect(idx: number) {
    if (selected !== null) return
    setSelected(idx)
    const newAnswers = [...answers]
    newAnswers[current] = idx
    setAnswers(newAnswers)
  }

  function handleNext() {
    if (current < technique.quiz.length - 1) {
      setCurrent(c => c + 1)
      setSelected(null)
    } else {
      const score = answers.filter((a, i) => a === technique.quiz[i].correct).length
      setLastScore(score)
      setDone(true)
      const xp = recordQuiz(technique.id, score)
      if (xp > 0) onXP(xp)
    }
  }

  function handleRetake() {
    setCurrent(0)
    setSelected(null)
    setAnswers(Array(4).fill(null))
    setDone(false)
  }

  if (done && lastScore !== null) {
    const passed = lastScore >= 3
    return (
      <div className="px-5 py-6">
        <h2 className="text-lg font-black text-gray-900 mb-4">✅ Brain Check</h2>
        <div className={`rounded-2xl p-6 text-center ${passed ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'}`}>
          <div className="text-5xl mb-3">{passed ? '🎉' : '💪'}</div>
          <p className="text-2xl font-black">{lastScore}/4</p>
          <p className={`font-bold mt-1 ${passed ? 'text-green-700' : 'text-orange-700'}`}>
            {passed ? 'Crushed it! +50 XP earned' : 'Almost! You need 3/4 to pass.'}
          </p>
          {!passed && (
            <button onClick={handleRetake} className={`mt-4 ${c.bg} text-white font-bold px-6 py-2 rounded-full ${c.bgHover} transition`}>
              Try Again
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="px-5 py-6">
      <h2 className="text-lg font-black text-gray-900 mb-1">🧠 Brain Check</h2>
      <p className="text-xs text-gray-400 mb-4">Question {current + 1} of {technique.quiz.length}</p>

      <div className="w-full bg-gray-100 rounded-full h-1.5 mb-5">
        <div className={`h-1.5 rounded-full ${c.bg} transition-all`} style={{ width: `${((current) / technique.quiz.length) * 100}%` }} />
      </div>

      <p className="font-black text-gray-900 text-base mb-4 leading-snug">{q.question}</p>

      <div className="space-y-2 mb-4">
        {q.options.map((opt, i) => {
          let cls = 'border-2 border-gray-200 bg-white text-gray-700'
          if (selected !== null) {
            if (i === q.correct) cls = 'border-2 border-green-500 bg-green-50 text-green-800 font-bold'
            else if (i === selected && i !== q.correct) cls = 'border-2 border-red-400 bg-red-50 text-red-700'
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all ${cls} ${selected === null ? 'hover:border-gray-400 cursor-pointer' : 'cursor-default'}`}
            >
              {opt}
            </button>
          )
        })}
      </div>

      {selected !== null && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 mb-4">
          <p className="text-xs text-gray-500 font-bold uppercase mb-1">Explanation</p>
          <p className="text-sm text-gray-700">{q.explanation}</p>
        </div>
      )}

      <button
        onClick={handleNext}
        disabled={selected === null}
        className={`w-full py-3 rounded-xl font-black text-white transition-all ${selected !== null ? `${c.bg} ${c.bgHover}` : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
      >
        {current < technique.quiz.length - 1 ? 'Next Question →' : 'See Results 🎯'}
      </button>
    </div>
  )
}
