import { Link } from 'react-router-dom'
import type { Technique } from '../types'
import type { TechniqueProgress } from '../types'
import { getColors } from '../lib/colors'
import { ProgressRing } from './ProgressRing'

type Props = {
  technique: Technique
  progress: TechniqueProgress
  expanded?: boolean
}

export function TechniqueCard({ technique, progress, expanded = false }: Props) {
  const c = getColors(technique.color)
  const steps = [progress.lessonRead, progress.quizPassed, progress.reflectionSaved, progress.challengeDone].filter(Boolean).length
  const mastered = steps === 4

  return (
    <Link
      to={`/learn/${technique.id}`}
      className={`relative flex flex-col rounded-2xl overflow-hidden shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl ${
        mastered ? 'ring-2 ring-yellow-400' : ''
      }`}
    >
      {/* Header */}
      <div className={`${mastered ? c.bg : steps > 0 ? c.bg : 'bg-gray-300'} p-4 flex items-start justify-between transition-colors duration-300`}>
        <div>
          <span className="text-3xl">{mastered ? '⭐' : technique.icon}</span>
          <div className="mt-1 text-xs font-bold text-white/80">#{technique.number}</div>
        </div>
        <ProgressRing steps={steps} total={4} color={mastered ? 'yellow' : technique.color} size={40} />
      </div>

      {/* Body */}
      <div className="bg-white p-3 flex-1">
        <p className={`font-black text-sm leading-tight ${mastered ? 'text-yellow-600' : c.textDark}`}>
          {technique.name}
        </p>
        {mastered && (
          <span className="inline-block mt-1 text-xs bg-yellow-100 text-yellow-700 font-bold px-2 py-0.5 rounded-full">
            MASTERED ⭐
          </span>
        )}
        {!mastered && steps === 0 && (
          <span className="inline-block mt-1 text-xs bg-gray-100 text-gray-400 font-bold px-2 py-0.5 rounded-full">
            🔒 Not started
          </span>
        )}
        {!mastered && steps > 0 && (
          <span className={`inline-block mt-1 text-xs ${c.bgLight} ${c.textDark} font-bold px-2 py-0.5 rounded-full`}>
            {steps}/4 done
          </span>
        )}

        {/* Expanded detail for Progress page */}
        {expanded && (
          <div className="mt-2 space-y-1">
            <Detail label="Lesson" done={progress.lessonRead} />
            <Detail label="Quiz" done={progress.quizPassed} extra={progress.quizScore !== null ? ` (${progress.quizScore}/4)` : ''} />
            <Detail label="Reflection" done={progress.reflectionSaved} />
            <Detail label="Challenge" done={progress.challengeDone} />
          </div>
        )}
      </div>
    </Link>
  )
}

function Detail({ label, done, extra = '' }: { label: string; done: boolean; extra?: string }) {
  return (
    <div className="flex items-center gap-1 text-xs">
      <span>{done ? '✅' : '⬜'}</span>
      <span className={done ? 'text-gray-700' : 'text-gray-400'}>{label}{extra}</span>
    </div>
  )
}
