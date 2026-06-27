import type { Technique } from '../../types'
import { getColors } from '../../lib/colors'

export function TakeawayCard({ technique }: { technique: Technique }) {
  const c = getColors(technique.color)
  return (
    <section className={`px-5 py-8 ${c.bg}`}>
      <h2 className="text-white/70 text-xs font-bold uppercase tracking-widest mb-3">Key Takeaway</h2>
      <p className="text-white text-xl font-black leading-snug">"{technique.keyTakeaway}"</p>
    </section>
  )
}
