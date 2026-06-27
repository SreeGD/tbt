import { Link } from 'react-router-dom'
import { techniques } from '../data/techniques'
import { TechniqueCard } from '../components/TechniqueCard'
import { useProgress } from '../context/ProgressContext'
import { useStreak } from '../context/StreakContext'
import { titleFromLevel, xpToNextLevel, LEVELS } from '../lib/xp'
import { DEFAULT_TECHNIQUE_PROGRESS } from '../types'

const MASTERY_MESSAGES: Record<number, string> = {
  0: 'Your journey starts with a single technique. Pick one. 🎯',
  1: 'You\'ve started. That\'s more than most people ever do.',
  3: 'You\'ve mastered 3 techniques. Eisenhower ran D-Day with these same principles.',
  5: 'Halfway there! Warren Buffett only needed 5 priorities.',
  7: 'You\'re in rare company. Most people give up at 3.',
  10: 'You\'re basically a Tactician at this point. 10/12 is elite.',
  12: 'LEGENDARY. You\'ve mastered all 12. Time Lord status: UNLOCKED 👑',
}

function getMasteryMessage(count: number): string {
  const keys = Object.keys(MASTERY_MESSAGES).map(Number).sort((a, b) => b - a)
  for (const k of keys) {
    if (count >= k) return MASTERY_MESSAGES[k]
  }
  return MASTERY_MESSAGES[0]
}

export function ProgressPage() {
  const { progress, masteryCount, totalXP, level } = useProgress()
  const { streak } = useStreak()
  const { current, needed, pct } = xpToNextLevel(totalXP)
  const nextLevel = LEVELS.find(l => l.level === level + 1)

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white px-6 py-8">
        <Link to="/" className="text-white/70 text-sm font-bold hover:text-white">← Dashboard</Link>
        <h1 className="text-2xl font-black mt-3">Your Deck 🃏</h1>
        <p className="text-white/70 mt-1">{masteryCount}/12 Mastered</p>
      </div>

      <div className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        {/* XP Summary */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Total XP</p>
              <p className="text-3xl font-black text-gray-900">⚡ {totalXP}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Level</p>
              <p className="text-lg font-black text-indigo-600">{titleFromLevel(level)}</p>
            </div>
          </div>
          {nextLevel && (
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>{current} XP</span>
                <span>{needed} XP to {nextLevel.title}</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )}
          {streak.longestStreak > 0 && (
            <p className="text-xs text-orange-500 font-bold mt-3">🔥 Longest streak: {streak.longestStreak} days</p>
          )}
        </div>

        {/* Mastery message */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3">
          <p className="text-sm font-bold text-indigo-800">{getMasteryMessage(masteryCount)}</p>
        </div>

        {/* Technique grid - expanded */}
        <div>
          <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">All Techniques</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {techniques.map(t => (
              <TechniqueCard
                key={t.id}
                technique={t}
                progress={progress[t.id] ?? { ...DEFAULT_TECHNIQUE_PROGRESS }}
                expanded
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
