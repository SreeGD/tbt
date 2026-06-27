import { useProgress } from '../context/ProgressContext'
import { titleFromLevel, xpToNextLevel } from '../lib/xp'

export function XPBadge() {
  const { totalXP, level } = useProgress()
  const { pct } = xpToNextLevel(totalXP)

  return (
    <div className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-full px-3 py-1">
      <span className="text-yellow-500">⚡</span>
      <div className="flex flex-col items-start">
        <span className="text-xs font-bold text-yellow-700 leading-none">{totalXP} XP</span>
        <span className="text-xs text-yellow-500 leading-none">{titleFromLevel(level)}</span>
      </div>
      <div className="w-16 h-1.5 bg-yellow-100 rounded-full overflow-hidden">
        <div className="h-full bg-yellow-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
