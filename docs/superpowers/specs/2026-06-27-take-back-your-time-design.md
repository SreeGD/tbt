# Take Back Your Time (TBT) — Design Spec
_Date: 2026-06-27_

## Overview

A teen-friendly, gamified self-learning website covering 12 time management techniques. Users learn each technique through punchy lessons, test themselves with quizzes, write reflections, and complete real-world challenges. Progress, XP, streaks, and mastery are all persisted in localStorage — no backend, no accounts.

**Deploy target:** GitHub Pages via GitHub Actions  
**Audience:** Teenagers (and adults who like fun) — personal use only

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Routing | React Router v6 |
| State | React Context + localStorage |
| Icons | Lucide React |
| Animations | Framer Motion (XP pop, card unlocks, badge reveals) |
| Deploy | GitHub Actions → GitHub Pages |
| Language | TypeScript |

---

## Color System

Each technique gets a unique color used for its card, header, and accent throughout its lesson page.

| # | Technique | Color | Tailwind |
|---|---|---|---|
| 1 | Timeboxing | Blue | `blue-500` |
| 2 | Pomodoro | Red/Tomato | `red-500` |
| 3 | 2-Minute Rule | Emerald | `emerald-500` |
| 4 | Kanban Board | Purple | `purple-500` |
| 5 | 1-3-5 Rule | Orange | `orange-500` |
| 6 | Eat the Frog | Lime | `lime-500` |
| 7 | Flowtime | Teal | `teal-500` |
| 8 | 80/20 Rule | Indigo | `indigo-500` |
| 9 | GTD | Pink | `pink-500` |
| 10 | 25/5 Rule | Amber | `amber-500` |
| 11 | Eisenhower Matrix | Cyan | `cyan-500` |
| 12 | Task Batching | Rose | `rose-500` |

---

## Data Model

### Technique Object (`src/data/techniques.ts`)

```ts
type Technique = {
  id: string                    // e.g. "timeboxing"
  number: number                // 1–12
  name: string
  tagline: string               // e.g. "Your calendar is your superpower"
  color: string                 // tailwind color key
  icon: string                  // emoji icon
  creditTo: string              // e.g. "h/t Marc Zao-Sanders"

  wowFact: string               // opening hook stat/fact
  cheatCode: string[]           // 3 bullet points, teen language
  realTalk: string              // relatable scenario paragraph
  scienceHook: string           // psychology in ≤60 words
  howToApply: string[]          // numbered steps
  funFacts: string[]            // 2–3 surprising facts
  pitfalls: string[]            // common mistakes
  keyTakeaway: string

  quiz: QuizQuestion[]          // 4 questions
  reflectionPrompt: string      // one casual question
  challenge: string             // one concrete daily action
}

type QuizQuestion = {
  question: string
  options: string[]             // 4 options
  correct: number               // index of correct option
  explanation: string           // shown after answering
}
```

### localStorage Schema

```ts
// tbt_progress
type Progress = {
  [techniqueId: string]: {
    lessonRead: boolean
    quizScore: number | null      // 0–4, null = not attempted
    quizPassed: boolean           // score >= 3
    reflectionSaved: boolean
    challengeDone: boolean
    masteryDate: string | null    // ISO date when all 4 completed
    xpEarned: number
  }
}

// tbt_streak
type Streak = {
  currentStreak: number
  lastActiveDate: string         // ISO date
  longestStreak: number
}
// Streak increments once per calendar day when the user completes ANY mastery action
// (quiz attempt, reflection save, or challenge completion). Checked on app load — if
// lastActiveDate is yesterday, increment; if 2+ days ago, reset to 0.

// tbt_daily
type Daily = {
  date: string                   // ISO date
  techniqueId: string            // today's assigned technique
}

// tbt_reflections
type Reflections = {
  [techniqueId: string]: string  // free text
}

// tbt_xp
type XP = {
  total: number
  level: number                  // derived but cached
}
```

### XP System

| Action | XP |
|---|---|
| Read lesson (scroll to bottom) | 20 XP |
| Pass quiz (3/4+) | 50 XP |
| Save reflection | 30 XP |
| Complete challenge | 70 XP |
| Full mastery (all 4) | +50 XP bonus |
| Daily streak bonus (each day) | +10 XP |

### Level Thresholds

| Level | Title | XP Required |
|---|---|---|
| 1 | Rookie | 0 |
| 2 | Time Apprentice | 150 |
| 3 | Tactician | 400 |
| 4 | Flow Master | 750 |
| 5 | Time Lord 👑 | 1200 |

---

## Routes

```
/              → Dashboard
/learn/:id     → Technique lesson + mastery flow
/progress      → Full mastery overview + deck
```

---

## Pages

### Dashboard (`/`)

**Header**
- Left: App logo "⏰ TBT" + tagline "Take Back Your Time"
- Right: XP badge (total XP + level title) + streak flame

**Hero — Today's Drop**
- Large card with today's technique (rotates daily, deterministic by date)
- Shows: technique name, icon, color, one-line wow fact
- CTA: "Start Today's Drop →"
- If already completed today: "✓ Crushed it! Come back tomorrow"

**Streak Banner**
- Fire emoji + "{n}-day streak"
- If streak = 0: "Start your streak today 🔥"
- Milestone messages: 3 days "Warren Buffett would approve", 7 days "One full week! 🏆", 30 days "Legendary 👑"

**Technique Deck**
- 3×4 grid of cards (responsive: 2×6 on mobile)
- Each card:
  - Background: technique color
  - Icon (emoji) + number badge
  - Technique name
  - Mastery state:
    - Locked (not started): grayscale silhouette with lock icon — still clickable, "locked" is visual only, all techniques are always accessible (free exploration)
    - In Progress: color + partial progress ring
    - Mastered: full color + gold ⭐ stamp + "MASTERED" label
- Click any card → `/learn/:id`

**Progress Bar**
- "X/12 techniques mastered"
- Colored fill bar

---

### Technique Page (`/learn/:id`)

**Top bar:** Back arrow + technique name + color accent + XP earned so far on this technique

**Vertical scroll sections (in order):**

**1. Whoa, Did You Know?**
- Full-width colored banner
- Big emoji icon
- `wowFact` text in large font
- Credit line (h/t name)

**2. The Cheat Code**
- Section header: "🎮 The Cheat Code"
- 3 bullet points from `cheatCode[]`
- Short, punchy, teen language

**3. Real Talk**
- Section header: "💬 Real Talk"
- One relatable paragraph from `realTalk`
- Styled as a casual callout box

**4. The Science (It's Wild)**
- Section header: "🧠 The Science (It's Wild)"
- `scienceHook` — 60 words max, surprising angle

**5. How To Actually Do It**
- Section header: "⚡ How To Actually Do It"
- Numbered step list from `howToApply[]`

**6. Fun Facts**
- Section header: "🤯 Fun Facts"
- 2–3 cards from `funFacts[]`, each styled as a colored fact chip

**7. Common Traps**
- Section header: "⚠️ Common Traps"
- Pitfall list from `pitfalls[]`

**8. Key Takeaway**
- Full-width callout in technique color
- `keyTakeaway` in bold quote style

---

**Mastery Zone** (sticky bottom panel expands as user scrolls past lesson)

**Brain Check ✅ (Quiz)**
- "Let's see what you got 🧠"
- 4 questions, one at a time
- Each question: text + 4 radio options
- On answer: immediate feedback (✓ correct explanation or ✗ right answer revealed)
- Final screen: score X/4 + pass/fail message
- Pass (3+): +50 XP animation
- Retake always allowed

**Your Take 💬 (Reflection)**
- Casual prompt from `reflectionPrompt`
- Textarea, auto-saves on blur
- "Saved ✓" micro-animation
- +30 XP on first save

**The Move 🎯 (Challenge)**
- Challenge description from `challenge`
- Large "I Did It! +70 XP 🔥" button
- One-time tap (confirms with confetti burst via canvas-confetti)
- Cannot be undone

**Mastery Badge**
- Appears when all 3 mastery steps complete
- Full-screen overlay: technique color background, ⭐ stamp, "YOU MASTERED [Technique Name]!", total XP earned
- Auto-dismisses after 3 seconds or on tap

---

### Progress Page (`/progress`)

**Header:** "Your Deck 🃏" + "X/12 Mastered"

**XP Summary Card**
- Total XP, current level, XP to next level (progress bar)
- Longest streak

**Technique Cards Grid**
- Same 3×4 grid as dashboard
- Each card expanded: shows quiz score, reflection ✓/✗, challenge ✓/✗
- Mastered cards get gold border + stamp

**Motivational Footer**
- Random fun fact about your current mastery count
- e.g. "You've mastered 4 techniques. Eisenhower ran D-Day with 3 of them."

---

## Component Tree

```
App
├── Router
│   ├── Navbar
│   │   ├── Logo
│   │   ├── XPBadge
│   │   └── StreakBadge
│   ├── Dashboard
│   │   ├── DailyDropCard
│   │   ├── StreakBanner
│   │   ├── TechniqueGrid
│   │   │   └── TechniqueCard × 12
│   │   └── ProgressBar
│   ├── TechniquePage
│   │   ├── LessonContent
│   │   │   ├── WowFactBanner
│   │   │   ├── CheatCodeSection
│   │   │   ├── RealTalkSection
│   │   │   ├── ScienceSection
│   │   │   ├── HowToSection
│   │   │   ├── FunFactsSection
│   │   │   ├── TrapsSection
│   │   │   └── TakeawayCard
│   │   └── MasteryZone
│   │       ├── QuizSection
│   │       ├── ReflectionSection
│   │       ├── ChallengeSection
│   │       └── MasteryBadgeOverlay
│   └── ProgressPage
│       ├── XPSummaryCard
│       ├── TechniqueGrid (expanded)
│       └── MotivationalFooter
└── Context
    ├── ProgressContext (reads/writes localStorage)
    └── StreakContext (reads/writes localStorage)
```

---

## Deployment

**GitHub Actions workflow (`.github/workflows/deploy.yml`):**
1. Trigger: push to `main`
2. Steps: checkout → node setup → `npm ci` → `npm run build` → deploy `dist/` to `gh-pages` branch
3. Vite config: `base: '/tbt/'` (matches GitHub Pages repo path)

---

## Content Plan

All 12 technique content objects written in `src/data/techniques.ts`.  
Each object includes: wowFact, cheatCode (3 bullets), realTalk, scienceHook, howToApply (steps), funFacts (2–3), pitfalls, keyTakeaway, quiz (4 questions + answers + explanations), reflectionPrompt, challenge.

Content tone checklist per technique:
- [ ] Opens with a surprising or counterintuitive stat
- [ ] Uses "you" throughout
- [ ] At least one teen-relatable scenario (school, gaming, social media, side hustle)
- [ ] Fun facts cite real origin (creator name, year, story)
- [ ] Quiz questions are scenario-based ("What would you do if...?"), not pure recall
- [ ] Challenge is completable in under 10 minutes today

---

## Out of Scope (v1)

- User accounts or cloud sync
- Social sharing of mastery badges
- Leaderboards
- Push notifications / reminders
- Audio or video content
- Mobile app
