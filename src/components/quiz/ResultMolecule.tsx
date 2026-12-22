import { Bond } from '@/components/molecule/Bond'
import type { SessionAnswer } from '@/lib/quiz'

/** Wynik jako cząsteczka: każdy atom wokół środka to jedno pytanie. */
export function ResultMolecule({ percent, answers }: { percent: number; answers: readonly SessionAnswer[] }) {
  const center = { x: 150, y: 150 }
  const atoms = answers.map((answer, i) => {
    const angle = ((i / answers.length) * 360 - 90) * (Math.PI / 180)
    return { ...answer, x: center.x + 114 * Math.cos(angle), y: center.y + 114 * Math.sin(angle) }
  })

  return (
    <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-72 animate-molecule" aria-hidden="true">
      {atoms.map((atom) => (
        <Bond key={atom.questionId} from={center} to={atom} width={7} />
      ))}
      {atoms.map((atom) => (
        <g key={atom.questionId} transform={`translate(${atom.x} ${atom.y})`}>
          <circle r="22" className={`stroke-white ${atom.isCorrect ? 'fill-success' : 'fill-error'}`} strokeWidth="4" />
          <path
            d={atom.isCorrect ? 'M-8 0.5L-2.5 6L8 -5.5' : 'M-6 -6L6 6M6 -6L-6 6'}
            className="fill-none stroke-white"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
      <circle cx="150" cy="150" r="62" className="fill-brand stroke-white" strokeWidth="7" />
      <path d="M118 117A46 46 0 0 1 155 104" className="fill-none stroke-sky" strokeWidth="7" strokeLinecap="round" />
      <text x="150" y="165" textAnchor="middle" fontSize="40" className="fill-white font-display font-extrabold">
        {percent}%
      </text>
    </svg>
  )
}
