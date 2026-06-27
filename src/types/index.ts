export type QuizQuestion = {
  question: string
  options: string[]
  correct: number
  explanation: string
}

export type Technique = {
  id: string
  number: number
  name: string
  tagline: string
  color: string
  icon: string
  creditTo: string
  wowFact: string
  cheatCode: string[]
  realTalk: string
  scienceHook: string
  howToApply: string[]
  funFacts: string[]
  pitfalls: string[]
  keyTakeaway: string
  quiz: QuizQuestion[]
  reflectionPrompt: string
  challenge: string
}

export type TechniqueProgress = {
  lessonRead: boolean
  quizScore: number | null
  quizPassed: boolean
  reflectionSaved: boolean
  challengeDone: boolean
  masteryDate: string | null
  xpEarned: number
}

export type ProgressMap = Record<string, TechniqueProgress>

export type Streak = {
  currentStreak: number
  lastActiveDate: string
  longestStreak: number
}

export type Daily = {
  date: string
  techniqueId: string
}

export type XPState = {
  total: number
  level: number
}

export const DEFAULT_TECHNIQUE_PROGRESS: TechniqueProgress = {
  lessonRead: false,
  quizScore: null,
  quizPassed: false,
  reflectionSaved: false,
  challengeDone: false,
  masteryDate: null,
  xpEarned: 0,
}
