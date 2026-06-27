import { useEffect, useRef } from 'react'
import type { Technique } from '../../types'
import { WowFactBanner } from './WowFactBanner'
import { CheatCodeSection } from './CheatCodeSection'
import { RealTalkSection } from './RealTalkSection'
import { ScienceSection } from './ScienceSection'
import { HowToSection } from './HowToSection'
import { FunFactsSection } from './FunFactsSection'
import { TrapsSection } from './TrapsSection'
import { TakeawayCard } from './TakeawayCard'
import { useProgress } from '../../context/ProgressContext'

type Props = { technique: Technique; onXP: (xp: number) => void }

export function LessonContent({ technique, onXP }: Props) {
  const { markLessonRead, getProgress } = useProgress()
  const bottomRef = useRef<HTMLDivElement>(null)
  const marked = useRef(false)

  useEffect(() => {
    const p = getProgress(technique.id)
    if (p.lessonRead) { marked.current = true; return }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !marked.current) {
          marked.current = true
          const xp = markLessonRead(technique.id)
          if (xp > 0) onXP(xp)
        }
      },
      { threshold: 0.1 }
    )
    if (bottomRef.current) observer.observe(bottomRef.current)
    return () => observer.disconnect()
  }, [technique.id, markLessonRead, getProgress, onXP])

  return (
    <div>
      <WowFactBanner technique={technique} />
      <CheatCodeSection technique={technique} />
      <RealTalkSection technique={technique} />
      <ScienceSection technique={technique} />
      <HowToSection technique={technique} />
      <FunFactsSection technique={technique} />
      <TrapsSection technique={technique} />
      <TakeawayCard technique={technique} />
      <div ref={bottomRef} className="h-1" />
    </div>
  )
}
