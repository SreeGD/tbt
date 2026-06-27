import type { Daily } from '../types'
import { techniques } from '../data/techniques'

export function getTodaysTechniqueId(): string {
  const today = new Date()
  const start = new Date(today.getFullYear(), 0, 0)
  const diff = today.getTime() - start.getTime()
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24))
  return techniques[dayOfYear % techniques.length].id
}

export function getDailyTechnique(stored: Daily | null): string {
  const today = new Date().toISOString().split('T')[0]
  if (stored && stored.date === today) return stored.techniqueId
  return getTodaysTechniqueId()
}
