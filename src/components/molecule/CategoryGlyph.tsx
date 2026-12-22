import type { ReactNode } from 'react'
import type { CategoryId } from '@/data/types'
import { Atom } from './Atom'
import { Bond } from './Bond'

const hexagon = Array.from({ length: 6 }, (_, i) => {
  const angle = ((i * 60 - 90) * Math.PI) / 180
  return { x: 60 + 32 * Math.cos(angle), y: 50 + 32 * Math.sin(angle) }
})

/** Zarys tablicy pierwiastków: [kolumna, wiersz]. */
const tableCells: [number, number][] = [
  [0, 0], [6, 0],
  [0, 1], [1, 1], [4, 1], [5, 1], [6, 1],
  [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2],
  [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3],
]

const glyphs: Record<CategoryId, ReactNode> = {
  podstawy: (
    <>
      <Bond from={{ x: 34, y: 26 }} to={{ x: 58, y: 52 }} width={5} />
      <Bond from={{ x: 38, y: 82 }} to={{ x: 58, y: 52 }} width={5} />
      <Bond from={{ x: 58, y: 52 }} to={{ x: 96, y: 52 }} width={5} />
      <Atom x={32} y={22} r={13} />
      <Atom x={36} y={84} r={13} />
      <Atom x={98} y={52} r={13} />
      <Atom x={60} y={52} r={19} />
    </>
  ),
  atom: (
    <>
      <circle cx="60" cy="50" r="27" className="fill-none stroke-bond" strokeWidth="2.5" />
      <circle cx="60" cy="50" r="43" className="fill-none stroke-bond" strokeWidth="2.5" />
      <Atom x={60} y={50} r={15} />
      <circle cx="41" cy="31" r="5" className="fill-atom" />
      <circle cx="79" cy="69" r="5" className="fill-atom" />
      <circle cx="100" cy="34" r="5" className="fill-atom" />
      <circle cx="33" cy="84" r="5" className="fill-atom" />
    </>
  ),
  'uklad-okresowy': tableCells.map(([column, row]) => {
    const highlighted = column === 5 && row === 1
    return (
      <circle
        key={`${column}-${row}`}
        cx={15 + column * 15}
        cy={27 + row * 16}
        r={highlighted ? 9 : 5.2}
        className={highlighted ? 'fill-brand stroke-white' : column < 2 ? 'fill-atom' : 'fill-bond'}
        strokeWidth={highlighted ? 2 : 0}
      />
    )
  }),
  wiazania: (
    <>
      <Bond from={{ x: 32, y: 50 }} to={{ x: 88, y: 50 }} order={2} width={6} />
      <Atom x={30} y={50} r={21} />
      <Atom x={90} y={50} r={21} />
    </>
  ),
  reakcje: (
    <>
      <Atom x={20} y={32} r={12} />
      <Atom x={20} y={70} r={12} tone="atom" />
      <path d="M44 51H66M59 43L67 51L59 59" className="fill-none stroke-bond" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <Bond from={{ x: 92, y: 36 }} to={{ x: 92, y: 66 }} width={5} />
      <Atom x={92} y={33} r={14} />
      <Atom x={92} y={69} r={14} tone="atom" />
    </>
  ),
  obliczenia: (
    <>
      <path d="M36 52H84V80a7 7 0 0 1-7 7H43a7 7 0 0 1-7-7Z" className="fill-bond" />
      <path d="M30 14H90M36 14V80a7 7 0 0 0 7 7H77a7 7 0 0 0 7-7V14M73 32H84M77 42H84M73 52H84" className="fill-none stroke-brand" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="51" cy="72" r="6" className="fill-brand" />
      <circle cx="67" cy="66" r="6" className="fill-brand" />
    </>
  ),
  'kwasy-zasady': (
    <>
      <Bond from={{ x: 72, y: 60 }} to={{ x: 100, y: 42 }} width={5} />
      <Atom x={28} y={40} r={18} tone="atom" label="H⁺" />
      <Atom x={76} y={60} r={22} label="O" />
      <Atom x={103} y={39} r={13} tone="atom" label="H" />
    </>
  ),
  sole: Array.from({ length: 12 }, (_, i) => {
    const column = i % 4
    const row = Math.floor(i / 4)
    const large = (column + row) % 2 === 0
    return <Atom key={i} x={21 + column * 26} y={24 + row * 26} r={large ? 14 : 9} tone={large ? 'brand' : 'atom'} />
  }),
  organiczna: (
    <>
      {hexagon.map((atom, i) => {
        const next = hexagon[(i + 1) % 6] ?? atom
        return <Bond key={i} from={atom} to={next} width={5} />
      })}
      <circle cx="60" cy="50" r="15" className="fill-none stroke-bond" strokeWidth="3" />
      {hexagon.map((atom, i) => (
        <Atom key={i} x={atom.x} y={atom.y} r={10} />
      ))}
    </>
  ),
}

export function CategoryGlyph({ id, className }: { id: CategoryId; className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      {glyphs[id]}
    </svg>
  )
}
