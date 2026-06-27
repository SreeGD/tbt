import type { Technique } from '../../types'
import { getColors } from '../../lib/colors'

export function CheatCodeSection({ technique }: { technique: Technique }) {
  const c = getColors(technique.color)
  return (
    <section className="px-5 py-6">
      <h2 className="text-lg font-black text-gray-900 mb-4">🎮 The Cheat Code</h2>
      <div className="space-y-3">
        {technique.cheatCode.map((item, i) => (
          <div key={i} className={`flex items-start gap-3 ${c.bgLight} rounded-xl p-3`}>
            <span className={`font-black text-lg ${c.text} flex-shrink-0`}>{i + 1}</span>
            <p className="font-bold text-gray-800 text-sm leading-snug">{item}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
