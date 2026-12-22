import { DIFFICULTY_LABEL, type Difficulty } from '@/data/types'

export function DifficultyBadge({ level }: { level: Difficulty }) {
  const extended = level === 'rozszerzony'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-sm font-medium ${
        extended ? 'bg-brand text-white' : 'bg-sky text-navy'
      }`}
    >
      <span aria-hidden="true" className="flex gap-0.5">
        <span className="size-1.5 rounded-full bg-current" />
        <span className={`size-1.5 rounded-full ${extended ? 'bg-current' : 'border border-current'}`} />
      </span>
      <span className="sr-only">Poziom: </span>
      {DIFFICULTY_LABEL[level]}
    </span>
  )
}
