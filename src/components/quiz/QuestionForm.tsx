import { ArrowRight, CircleCheck, CircleX } from 'lucide-react'
import { type FormEvent, useEffect, useRef } from 'react'
import { Chem, Rich } from '@/components/Chem'
import { Button } from '@/components/ui/Button'
import type { QuizQuestion } from '@/data/types'

interface QuestionFormProps {
  question: QuizQuestion
  options: readonly string[]
  selected: string | null
  checked: boolean
  isLast: boolean
  /** Przenosi fokus na treść pytania po przejściu do kolejnego. */
  focusOnMount: boolean
  onSelect: (option: string) => void
  onCheck: () => void
  onNext: () => void
}

type OptionState = 'idle' | 'selected' | 'correct' | 'wrong' | 'muted'

const optionStyles: Record<OptionState, string> = {
  idle: 'border-line bg-white hover:border-bond hover:bg-mist cursor-pointer',
  selected: 'border-brand bg-sky cursor-pointer',
  correct: 'border-success bg-success-soft',
  wrong: 'border-error bg-error-soft',
  muted: 'border-line bg-white text-slate',
}

const markerStyles: Record<OptionState, string> = {
  idle: 'border-bond bg-white',
  selected: 'border-brand bg-brand shadow-[inset_0_0_0_4px_white]',
  correct: 'border-success bg-success',
  wrong: 'border-error bg-error',
  muted: 'border-line bg-white',
}

function getOptionState(option: string, { question, selected, checked }: Pick<QuestionFormProps, 'question' | 'selected' | 'checked'>): OptionState {
  if (!checked) return option === selected ? 'selected' : 'idle'
  if (option === question.correct) return 'correct'
  return option === selected ? 'wrong' : 'muted'
}

export function QuestionForm(props: QuestionFormProps) {
  const { question, options, selected, checked, isLast, focusOnMount, onSelect, onCheck, onNext } = props
  const headingRef = useRef<HTMLHeadingElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const isCorrect = selected === question.correct

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus()
  }, [focusOnMount])

  useEffect(() => {
    const next = nextRef.current
    if (!checked || !next) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    next.focus({ preventScroll: true })
    next.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' })
  }, [checked])

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (checked) onNext()
    else onCheck()
  }

  return (
    <form onSubmit={onSubmit} className="animate-page">
      <fieldset>
        <legend className="w-full">
          <h2 ref={headingRef} tabIndex={-1} className="text-2xl leading-snug font-bold sm:text-[1.75rem]">
            <Rich>{question.text}</Rich>
          </h2>
          {question.formula && (
            <p className="mt-4 rounded-card bg-mist px-5 py-4 font-display text-xl font-semibold text-brand">
              <Chem>{question.formula}</Chem>
            </p>
          )}
        </legend>

        <div className="mt-6 grid gap-3">
          {options.map((option) => {
            const state = getOptionState(option, props)
            return (
              <label
                key={option}
                className={`flex min-h-14 items-center gap-3.5 rounded-card border-2 px-4 py-3 text-[1.05rem] transition duration-200 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-atom ${optionStyles[state]}`}
              >
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  checked={option === selected}
                  disabled={checked}
                  onChange={() => onSelect(option)}
                  className="sr-only"
                />
                <span aria-hidden="true" className={`size-5 shrink-0 rounded-full border-2 transition duration-200 ${markerStyles[state]}`} />
                <span className="min-w-0 flex-1">
                  <Rich>{option}</Rich>
                </span>
                {state === 'correct' && (
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-success-ink">
                    <CircleCheck aria-hidden="true" className="size-5" /> Poprawna
                  </span>
                )}
                {state === 'wrong' && (
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-error-ink">
                    <CircleX aria-hidden="true" className="size-5" /> Twój wybór
                  </span>
                )}
              </label>
            )
          })}
        </div>
      </fieldset>

      <div aria-live="polite">
        {checked && (
          <div className={`mt-6 animate-page rounded-card p-5 ${isCorrect ? 'bg-success-soft' : 'bg-error-soft'}`}>
            <p className={`font-display text-lg font-bold ${isCorrect ? 'text-success-ink' : 'text-error-ink'}`}>
              {isCorrect ? 'Dobrze!' : 'Tym razem nie.'}
            </p>
            <p className="mt-1">
              <Rich>{question.explanation}</Rich>
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 flex justify-end">
        {checked ? (
          <Button key="next" ref={nextRef} type="submit" className="w-full scroll-mb-6 sm:w-auto">
            {isLast ? 'Zobacz wynik' : 'Dalej'} <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        ) : (
          <Button key="check" type="submit" disabled={selected === null} className="w-full sm:w-auto">
            Sprawdź odpowiedź
          </Button>
        )}
      </div>
    </form>
  )
}
