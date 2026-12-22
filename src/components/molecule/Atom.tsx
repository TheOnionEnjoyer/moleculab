export type AtomTone = 'brand' | 'atom' | 'navy'

const fills: Record<AtomTone, string> = { brand: 'fill-brand', atom: 'fill-atom', navy: 'fill-navy' }

interface AtomProps {
  x: number
  y: number
  r: number
  tone?: AtomTone
  label?: string
}

const point = (cx: number, cy: number, radius: number, degrees: number) => {
  const angle = (degrees * Math.PI) / 180
  return `${(cx + radius * Math.cos(angle)).toFixed(1)} ${(cy + radius * Math.sin(angle)).toFixed(1)}`
}

/** Atom narysowany tak jak w logo: biały obrys i jasny refleks w lewym górnym rogu. */
export function Atom({ x, y, r, tone = 'brand', label }: AtomProps) {
  const shine = r * 0.72
  return (
    <g>
      <circle cx={x} cy={y} r={r} className={`${fills[tone]} stroke-white`} strokeWidth={r * 0.13} />
      <path
        d={`M${point(x, y, shine, 222)} A${shine} ${shine} 0 0 1 ${point(x, y, shine, 276)}`}
        className="fill-none stroke-sky"
        strokeWidth={r * 0.13}
        strokeLinecap="round"
      />
      {label && (
        <text
          x={x}
          y={y}
          dy="0.36em"
          textAnchor="middle"
          fontSize={r * 0.78}
          className="fill-white font-display font-bold"
        >
          {label}
        </text>
      )}
    </g>
  )
}
