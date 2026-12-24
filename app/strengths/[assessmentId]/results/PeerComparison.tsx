import TraitScale from '@/components/personality/TraitScale'

interface TraitDelta {
  trait: string
  label: string
  score: number
  avg: number
  delta: number
}

function TraitRow({ item }: { item: TraitDelta }) {
  return (
    <li>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-gray-900">{item.label}</span>
        <span dir="ltr" className="text-sm font-bold text-gray-900 tabular-nums">
          {item.delta >= 0 ? '+' : '−'}{Math.abs(item.delta).toFixed(1)}
        </span>
      </div>
      <TraitScale score={item.score} avg={item.avg} />
    </li>
  )
}

export default function PeerComparison({
  childName,
  traitScores,
  peerAvgScores,
  subtitle,
  traitLabels,
  dir,
  t,
}: {
  childName: string
  traitScores: Record<string, number>
  peerAvgScores: Record<string, number>
  subtitle: string
  traitLabels: Record<string, string>
  dir: 'ltr' | 'rtl'
  t: {
    peerTitle: (name: string) => string
    peerAbove: string
    peerBelow: string
    peerAvgLabel: string
  }
}) {
  const deltas: TraitDelta[] = Object.entries(traitScores)
    .filter(([trait]) => peerAvgScores[trait] != null)
    .map(([trait, score]) => ({
      trait,
      label: traitLabels[trait] ?? trait,
      score,
      avg:   peerAvgScores[trait],
      delta: score - peerAvgScores[trait],
    }))
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))

  const above = deltas.filter((d) => d.delta >=  0.25).slice(0, 5)
  const below = deltas.filter((d) => d.delta <= -0.25).slice(0, 5)

  if (above.length === 0 && below.length === 0) return null

  return (
    <section className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-8" dir={dir}>
      <h2 className="text-base font-semibold text-gray-900">{t.peerTitle(childName)}</h2>
      <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
      <div className="flex items-center gap-5 text-xs text-gray-500 mt-3 mb-6">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-indigo-600" />{childName}</span>
        <span className="flex items-center gap-1.5"><span className="w-0.5 h-3.5 rounded-full bg-gray-500" />{t.peerAvgLabel}</span>
      </div>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
        {[{ title: t.peerAbove, items: above }, { title: t.peerBelow, items: below }]
          .filter((g) => g.items.length > 0)
          .map((g) => (
            <div key={g.title}>
              <h3 className="text-xs font-medium text-gray-500 mb-2">{g.title}</h3>
              <ul className="space-y-2.5">
                {g.items.map((item) => <TraitRow key={item.trait} item={item} />)}
              </ul>
            </div>
          ))}
      </div>
    </section>
  )
}
