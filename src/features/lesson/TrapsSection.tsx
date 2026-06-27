import type { Technique } from '../../types'

export function TrapsSection({ technique }: { technique: Technique }) {
  return (
    <section className="px-5 py-6 bg-gray-50">
      <h2 className="text-lg font-black text-gray-900 mb-4">⚠️ Common Traps</h2>
      <div className="space-y-3">
        {technique.pitfalls.map((trap, i) => (
          <div key={i} className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl p-3">
            <span className="text-red-400 flex-shrink-0">⚠️</span>
            <p className="text-red-800 text-sm leading-relaxed">{trap}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
