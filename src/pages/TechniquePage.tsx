import { useState, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { techniques } from '../data/techniques'
import { getColors } from '../lib/colors'
import { LessonContent } from '../features/lesson/LessonContent'
import { MasteryZone } from '../features/mastery/MasteryZone'
import { XPPopup } from '../components/XPPopup'

export function TechniquePage() {
  const { id } = useParams<{ id: string }>()
  const technique = techniques.find(t => t.id === id)
  const [xpPopup, setXpPopup] = useState<{ visible: boolean; xp: number }>({ visible: false, xp: 0 })

  const showXP = useCallback((xp: number) => {
    setXpPopup({ visible: true, xp })
    setTimeout(() => setXpPopup(p => ({ ...p, visible: false })), 1800)
  }, [])

  if (!technique) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-xl font-bold text-gray-500">Technique not found.</p>
        <Link to="/" className="text-indigo-500 font-bold hover:underline">← Back home</Link>
      </div>
    )
  }

  const c = getColors(technique.color)

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Top bar */}
      <div className={`${c.bg} sticky top-16 z-30 px-4 py-3 flex items-center gap-3`}>
        <Link to="/" className="text-white/80 hover:text-white font-bold text-sm">← Back</Link>
        <div className="h-4 w-px bg-white/30" />
        <span className="text-white font-black text-sm">{technique.name}</span>
        <span className="ml-auto text-white/60 text-xs">#{technique.number}</span>
      </div>

      <LessonContent technique={technique} onXP={showXP} />
      <MasteryZone technique={technique} onXP={showXP} />
      <XPPopup xp={xpPopup.xp} visible={xpPopup.visible} />
    </div>
  )
}
