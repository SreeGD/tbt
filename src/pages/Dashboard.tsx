import { Link } from 'react-router-dom'
import { techniques } from '../data/techniques'
import { TechniqueCard } from '../components/TechniqueCard'
import { useProgress } from '../context/ProgressContext'
import { useStreak } from '../context/StreakContext'
import { getColors } from '../lib/colors'
import { getDailyTechnique } from '../lib/daily'
import { storage } from '../lib/storage'
import { titleFromLevel } from '../lib/xp'

function getGreeting(): string {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export function Dashboard() {
  const { progress, getProgress, masteryCount, totalXP, level } = useProgress()
  const { streak, message } = useStreak()

  const dailyId = getDailyTechnique(storage.getDaily())
  const daily = techniques.find(t => t.id === dailyId) ?? techniques[0]
  const dailyProgress = getProgress(daily.id)
  const dailyDone = dailyProgress.lessonRead && dailyProgress.quizPassed && dailyProgress.reflectionSaved && dailyProgress.challengeDone
  const dc = getColors(daily.color)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero greeting */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-700 text-white px-6 py-8">
        <p className="text-gray-400 text-sm">{getGreeting()} 👋</p>
        <h1 className="text-2xl font-black mt-1">Take Back Your Time.</h1>
        <p className="text-gray-300 text-sm mt-1">12 techniques. Real results. Start now.</p>

        {/* XP + level */}
        <div className="mt-4 flex items-center gap-3">
          <div className="bg-yellow-400 text-yellow-900 font-black text-sm px-3 py-1 rounded-full">
            ⚡ {totalXP} XP
          </div>
          <div className="text-gray-300 text-sm">{titleFromLevel(level)}</div>
          {streak.currentStreak > 0 && (
            <div className="bg-orange-500 text-white font-bold text-sm px-3 py-1 rounded-full">
              🔥 {streak.currentStreak} day streak
            </div>
          )}
        </div>
      </div>

      <div className="px-4 py-6 space-y-6 max-w-2xl mx-auto">
        {/* Streak banner */}
        <div className="bg-orange-50 border border-orange-200 rounded-2xl px-4 py-3 flex items-center gap-3">
          <span className="text-2xl">🔥</span>
          <p className="font-bold text-orange-700 text-sm">{message}</p>
        </div>

        {/* Today's Drop */}
        <div>
          <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Today's Drop</h2>
          <div className={`rounded-2xl overflow-hidden shadow-lg ${dc.bg}`}>
            <div className="p-5 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-4xl">{daily.icon}</span>
                  <h3 className="text-xl font-black mt-2">{daily.name}</h3>
                  <p className="text-white/80 text-sm mt-1">"{daily.wowFact.slice(0, 80)}..."</p>
                </div>
                <span className="text-5xl opacity-20">#{daily.number}</span>
              </div>
              {dailyDone ? (
                <div className="mt-4 bg-white/20 rounded-xl px-4 py-2 text-center font-black text-white">
                  ✅ Crushed it! Come back tomorrow.
                </div>
              ) : (
                <Link
                  to={`/learn/${daily.id}`}
                  className="mt-4 block bg-white/20 hover:bg-white/30 transition rounded-xl px-4 py-2 text-center font-black text-white"
                >
                  Start Today's Drop →
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-gray-700">{masteryCount}/12 techniques mastered</span>
            <Link to="/progress" className="text-xs text-indigo-500 font-bold hover:underline">View deck →</Link>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-700"
              style={{ width: `${(masteryCount / 12) * 100}%` }}
            />
          </div>
        </div>

        {/* Technique grid */}
        <div>
          <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">The Full Deck</h2>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {techniques.map(t => (
              <TechniqueCard key={t.id} technique={t} progress={progress[t.id] ?? { lessonRead: false, quizScore: null, quizPassed: false, reflectionSaved: false, challengeDone: false, masteryDate: null, xpEarned: 0 }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
