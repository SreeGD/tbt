import type { Technique } from '../../types'
import { getColors } from '../../lib/colors'

export function FunFactsSection({ technique }: { technique: Technique }) {
  const c = getColors(technique.color)
  return (
    <section className="px-5 py-6">
      <h2 className="text-lg font-black text-gray-900 mb-4">🤯 Fun Facts</h2>
      <div className="space-y-3">
        {technique.funFacts.map((fact, i) => (
          <div key={i} className={`${c.bgLight} rounded-xl p-4 text-sm text-gray-700 leading-relaxed font-medium`}>
            {fact}
          </div>
        ))}
      </div>
    </section>
  )
}
