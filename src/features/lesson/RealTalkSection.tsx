import type { Technique } from '../../types'
import { getColors } from '../../lib/colors'

export function RealTalkSection({ technique }: { technique: Technique }) {
  const c = getColors(technique.color)
  return (
    <section className="px-5 py-6 bg-gray-50">
      <h2 className="text-lg font-black text-gray-900 mb-4">💬 Real Talk</h2>
      <div className={`border-l-4 ${c.border} pl-4`}>
        <p className="text-gray-700 leading-relaxed text-sm">{technique.realTalk}</p>
      </div>
    </section>
  )
}
