import type { Technique } from '../../types'
import { getColors } from '../../lib/colors'

export function HowToSection({ technique }: { technique: Technique }) {
  const c = getColors(technique.color)
  return (
    <section className="px-5 py-6 bg-gray-50">
      <h2 className="text-lg font-black text-gray-900 mb-4">⚡ How To Actually Do It</h2>
      <ol className="space-y-3">
        {technique.howToApply.map((step, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className={`w-6 h-6 rounded-full ${c.bg} text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5`}>{i + 1}</span>
            <p className="text-gray-700 text-sm leading-relaxed">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
