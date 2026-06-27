import type { Streak } from '../types'

export function todayISO(): string {
  return new Date().toISOString().split('T')[0]
}

export function yesterdayISO(): string {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().split('T')[0]
}

export function updateStreak(streak: Streak): Streak {
  const today = todayISO()
  if (streak.lastActiveDate === today) return streak
  const isConsecutive = streak.lastActiveDate === yesterdayISO()
  const newCurrent = isConsecutive ? streak.currentStreak + 1 : 1
  return {
    currentStreak: newCurrent,
    lastActiveDate: today,
    longestStreak: Math.max(streak.longestStreak, newCurrent),
  }
}

export function getStreakMessage(streak: number): string {
  if (streak === 0) return 'Start your streak today 🔥'
  if (streak >= 30) return `${streak} days. Legendary 👑`
  if (streak >= 7) return `${streak} days. One full week! 🏆`
  if (streak >= 3) return `${streak} days. Warren Buffett would approve.`
  return `${streak}-day streak 🔥`
}
