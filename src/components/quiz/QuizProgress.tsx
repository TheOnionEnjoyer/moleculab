import type { SessionAnswer } from '@/lib/quiz'

interface QuizProgressProps {
  current: number
  total: number
  answers: readonly SessionAnswer[]
}

/** Pasek postępu w postaci łańcucha: każde pytanie to atom, a ukończone odcinki to wiązania. */
export function QuizProgress({ current, total, answers }: QuizProgressProps) {
  const filled = Math.min(answers.length, total - 1) / (total - 1)

  return (
    <div>
      <p className="mb-3 flex justify-between font-medium">
        <span>
          Pytanie {current + 1} z {total}
        </span>
        <span className="text-slate">{Math.round((answers.length / total) * 100)}% ukończone</span>
      </p>
      <div
        role="progressbar"
        aria-label="Postęp quizu"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={answers.length}
        aria-valuetext={`Ukończono ${answers.length} z ${total}`}
        className="relative flex items-center justify-between"
      >
        <span className="absolute inset-x-2 h-1.5 rounded-full bg-line" />
        <span
          className="absolute inset-x-2 h-1.5 origin-left rounded-full bg-bond transition-transform duration-700 ease-out-soft"
          style={{ transform: `scaleX(${filled})` }}
        />
        {Array.from({ length: total }, (_, i) => {
          const answer = answers[i]
          const color = answer
            ? answer.isCorrect
              ? 'bg-success'
              : 'bg-error'
            : i === current
              ? 'bg-brand'
              : 'bg-line'
          return (
            <span
              key={i}
              className={`relative rounded-full border-3 border-white transition-all duration-300 ${color} ${i === current ? 'size-7' : 'size-5'}`}
            />
          )
        })}
      </div>
    </div>
  )
}
