interface BondProps {
  from: { x: number; y: number }
  to: { x: number; y: number }
  order?: 1 | 2
  width?: number
}

/** Wiązanie w stylu logo: jasnoniebieska kreska z białym obrysem. */
export function Bond({ from, to, order = 1, width = 10 }: BondProps) {
  const length = Math.hypot(to.x - from.x, to.y - from.y)
  const normal = { x: -(to.y - from.y) / length, y: (to.x - from.x) / length }
  const offsets = order === 2 ? [-width * 0.95, width * 0.95] : [0]

  return offsets.map((offset) => {
    const d = `M${from.x + normal.x * offset} ${from.y + normal.y * offset} L${to.x + normal.x * offset} ${to.y + normal.y * offset}`
    return (
      <g key={offset} className="fill-none">
        <path d={d} className="stroke-white" strokeWidth={width * 1.7} />
        <path d={d} className="stroke-bond" strokeWidth={width} />
      </g>
    )
  })
}
