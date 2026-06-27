import type { Technique } from '../../types'

export function ScienceSection({ technique }: { technique: Technique }) {
  return (
    <section className="px-5 py-6">
      <h2 className="text-lg font-black text-gray-900 mb-4">🧠 The Science (It's Wild)</h2>
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4">
        <p className="text-indigo-900 leading-relaxed text-sm font-medium">{technique.scienceHook}</p>
      </div>
    </section>
  )
}
