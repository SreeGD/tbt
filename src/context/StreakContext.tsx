import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Streak } from '../types'
import { storage } from '../lib/storage'
import { updateStreak, getStreakMessage } from '../lib/streak'

type StreakContextType = {
  streak: Streak
  message: string
  recordActivity: () => void
}

const StreakContext = createContext<StreakContextType | null>(null)

export function StreakProvider({ children }: { children: ReactNode }) {
  const [streak, setStreak] = useState<Streak>(() => storage.getStreak())

  const recordActivity = useCallback(() => {
    setStreak(prev => {
      const next = updateStreak(prev)
      storage.setStreak(next)
      return next
    })
  }, [])

  return (
    <StreakContext.Provider value={{
      streak,
      message: getStreakMessage(streak.currentStreak),
      recordActivity,
    }}>
      {children}
    </StreakContext.Provider>
  )
}

export function useStreak() {
  const ctx = useContext(StreakContext)
  if (!ctx) throw new Error('useStreak must be used within StreakProvider')
  return ctx
}
