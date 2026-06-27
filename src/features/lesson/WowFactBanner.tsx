import type { Technique } from '../../types'
import { getColors } from '../../lib/colors'

export function WowFactBanner({ technique }: { technique: Technique }) {
  const c = getColors(technique.color)
  return (
    <div className={`${c.bg} text-white px-6 py-8 text-center`}>
      <div className="text-6xl mb-4">{technique.icon}</div>
      <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-2">{technique.creditTo}</p>
      <p className="text-xl font-black leading-snug">"{technique.wowFact}"</p>
    </div>
  )
}
