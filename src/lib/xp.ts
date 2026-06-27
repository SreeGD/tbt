export const XP_ACTIONS = {
  LESSON_READ: 20,
  QUIZ_PASSED: 50,
  REFLECTION_SAVED: 30,
  CHALLENGE_DONE: 70,
  MASTERY_BONUS: 50,
  STREAK_BONUS: 10,
} as const

export const LEVELS = [
  { level: 1, title: 'Rookie', min: 0 },
  { level: 2, title: 'Time Apprentice', min: 150 },
  { level: 3, title: 'Tactician', min: 400 },
  { level: 4, title: 'Flow Master', min: 750 },
  { level: 5, title: 'Time Lord 👑', min: 1200 },
] as const

export function levelFromXP(xp: number): number {
  let level = 1
  for (const l of LEVELS) {
    if (xp >= l.min) level = l.level
  }
  return level
}

export function titleFromLevel(level: number): string {
  return LEVELS.find(l => l.level === level)?.title ?? 'Rookie'
}

export function xpToNextLevel(xp: number): { current: number; needed: number; pct: number } {
  const currentLevel = levelFromXP(xp)
  if (currentLevel >= LEVELS.length) return { current: xp, needed: xp, pct: 100 }
  const currentMin = LEVELS[currentLevel - 1].min
  const nextMin = LEVELS[currentLevel].min
  const current = xp - currentMin
  const needed = nextMin - currentMin
  return { current, needed, pct: Math.round((current / needed) * 100) }
}
