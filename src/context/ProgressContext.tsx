import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { ProgressMap, TechniqueProgress } from '../types'
import { DEFAULT_TECHNIQUE_PROGRESS } from '../types'
import { storage } from '../lib/storage'
import { XP_ACTIONS, levelFromXP } from '../lib/xp'

type ProgressContextType = {
  progress: ProgressMap
  getProgress: (id: string) => TechniqueProgress
  markLessonRead: (id: string) => number
  recordQuiz: (id: string, score: number) => number
  saveReflection: (id: string) => number
  completeChallenge: (id: string) => number
  masteryCount: number
  totalXP: number
  level: number
}

const ProgressContext = createContext<ProgressContextType | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressMap>(() => storage.getProgress())
  const [xpState, setXPState] = useState(() => storage.getXP())

  const addXP = useCallback((amount: number) => {
    setXPState(prev => {
      const total = prev.total + amount
      const level = levelFromXP(total)
      const next = { total, level }
      storage.setXP(next)
      return next
    })
    return amount
  }, [])

  const updateProgress = useCallback((id: string, patch: Partial<TechniqueProgress>) => {
    setProgress(prev => {
      const current = prev[id] ?? { ...DEFAULT_TECHNIQUE_PROGRESS }
      const updated = { ...current, ...patch }
      const next = { ...prev, [id]: updated }
      storage.setProgress(next)
      return next
    })
  }, [])

  const getProgress = useCallback((id: string) => {
    return progress[id] ?? { ...DEFAULT_TECHNIQUE_PROGRESS }
  }, [progress])

  const markLessonRead = useCallback((id: string) => {
    const p = progress[id] ?? { ...DEFAULT_TECHNIQUE_PROGRESS }
    if (p.lessonRead) return 0
    const xp = XP_ACTIONS.LESSON_READ
    updateProgress(id, { lessonRead: true, xpEarned: p.xpEarned + xp })
    return addXP(xp)
  }, [progress, updateProgress, addXP])

  const recordQuiz = useCallback((id: string, score: number) => {
    const p = progress[id] ?? { ...DEFAULT_TECHNIQUE_PROGRESS }
    const passed = score >= 3
    const wasAlreadyPassed = p.quizPassed
    const xp = (passed && !wasAlreadyPassed) ? XP_ACTIONS.QUIZ_PASSED : 0
    updateProgress(id, { quizScore: score, quizPassed: passed, xpEarned: p.xpEarned + xp })
    if (xp > 0) addXP(xp)
    return xp
  }, [progress, updateProgress, addXP])

  const saveReflection = useCallback((id: string) => {
    const p = progress[id] ?? { ...DEFAULT_TECHNIQUE_PROGRESS }
    if (p.reflectionSaved) return 0
    const xp = XP_ACTIONS.REFLECTION_SAVED
    updateProgress(id, { reflectionSaved: true, xpEarned: p.xpEarned + xp })
    return addXP(xp)
  }, [progress, updateProgress, addXP])

  const completeChallenge = useCallback((id: string) => {
    const p = progress[id] ?? { ...DEFAULT_TECHNIQUE_PROGRESS }
    if (p.challengeDone) return 0
    const xp = XP_ACTIONS.CHALLENGE_DONE
    const now = new Date().toISOString().split('T')[0]

    // check mastery bonus
    const willBeMastered = p.lessonRead && p.quizPassed && p.reflectionSaved
    const bonusXP = willBeMastered ? XP_ACTIONS.MASTERY_BONUS : 0
    const totalXp = xp + bonusXP

    updateProgress(id, {
      challengeDone: true,
      xpEarned: p.xpEarned + totalXp,
      masteryDate: willBeMastered ? now : null,
    })
    addXP(totalXp)
    return totalXp
  }, [progress, updateProgress, addXP])

  const masteryCount = Object.values(progress).filter(p =>
    p.lessonRead && p.quizPassed && p.reflectionSaved && p.challengeDone
  ).length

  return (
    <ProgressContext.Provider value={{
      progress, getProgress,
      markLessonRead, recordQuiz, saveReflection, completeChallenge,
      masteryCount, totalXP: xpState.total, level: xpState.level,
    }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
