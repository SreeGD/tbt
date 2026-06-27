import type { ProgressMap, Streak, Daily, XPState } from '../types'

const KEYS = {
  PROGRESS: 'tbt_progress',
  STREAK: 'tbt_streak',
  DAILY: 'tbt_daily',
  REFLECTIONS: 'tbt_reflections',
  XP: 'tbt_xp',
} as const

function get<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function set<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export const storage = {
  getProgress: (): ProgressMap => get<ProgressMap>(KEYS.PROGRESS, {}),
  setProgress: (p: ProgressMap) => set(KEYS.PROGRESS, p),

  getStreak: (): Streak => get<Streak>(KEYS.STREAK, { currentStreak: 0, lastActiveDate: '', longestStreak: 0 }),
  setStreak: (s: Streak) => set(KEYS.STREAK, s),

  getDaily: (): Daily | null => get<Daily | null>(KEYS.DAILY, null),
  setDaily: (d: Daily) => set(KEYS.DAILY, d),

  getReflections: (): Record<string, string> => get<Record<string, string>>(KEYS.REFLECTIONS, {}),
  setReflections: (r: Record<string, string>) => set(KEYS.REFLECTIONS, r),

  getXP: (): XPState => get<XPState>(KEYS.XP, { total: 0, level: 1 }),
  setXP: (x: XPState) => set(KEYS.XP, x),
}
