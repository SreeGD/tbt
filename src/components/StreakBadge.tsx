import { useStreak } from '../context/StreakContext'

export function StreakBadge() {
  const { streak } = useStreak()
  return (
    <div className="flex items-center gap-1 bg-orange-50 border border-orange-200 rounded-full px-3 py-1">
      <span>🔥</span>
      <span className="text-sm font-bold text-orange-700">{streak.currentStreak}</span>
    </div>
  )
}
