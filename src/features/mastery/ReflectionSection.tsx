import { useState, useCallback } from 'react'
import type { Technique } from '../../types'
import { useProgress } from '../../context/ProgressContext'
import { storage } from '../../lib/storage'

type Props = { technique: Technique; onXP: (xp: number) => void }

export function ReflectionSection({ technique, onXP }: Props) {
  const { saveReflection, getProgress } = useProgress()
  const p = getProgress(technique.id)

  const [text, setText] = useState(() => storage.getReflections()[technique.id] ?? '')
  const [saved, setSaved] = useState(p.reflectionSaved)

  const handleBlur = useCallback(() => {
    const reflections = storage.getReflections()
    reflections[technique.id] = text
    storage.setReflections(reflections)
    if (!saved && text.trim().length > 0) {
      setSaved(true)
      const xp = saveReflection(technique.id)
      if (xp > 0) onXP(xp)
    }
  }, [text, saved, technique.id, saveReflection, onXP])

  return (
    <div className="px-5 py-6 bg-gray-50">
      <h2 className="text-lg font-black text-gray-900 mb-2">💬 Your Take</h2>
      <p className="text-sm text-gray-500 mb-4 italic">"{technique.reflectionPrompt}"</p>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        onBlur={handleBlur}
        placeholder="Write your honest take here..."
        rows={4}
        className={`w-full border-2 rounded-xl p-3 text-sm text-gray-700 resize-none focus:outline-none focus:border-${technique.color}-400 transition ${saved ? 'border-green-400 bg-green-50' : 'border-gray-200 bg-white'}`}
      />
      {saved && (
        <p className="text-green-600 text-xs font-bold mt-1">✓ Saved +30 XP</p>
      )}
    </div>
  )
}
