type Props = { steps: number; total: number; color: string; size?: number }

export function ProgressRing({ steps, total, color, size = 48 }: Props) {
  const radius = (size - 6) / 2
  const circumference = 2 * Math.PI * radius
  const pct = total === 0 ? 0 : steps / total
  const offset = circumference * (1 - pct)
  const colorClass = `stroke-${color}-500`

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="#e5e7eb" strokeWidth={5} />
      <circle
        cx={size/2} cy={size/2} r={radius} fill="none" strokeWidth={5}
        className={colorClass}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
      />
    </svg>
  )
}
