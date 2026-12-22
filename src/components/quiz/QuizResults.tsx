import { ArrowRight, RotateCcw } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { Rich } from '@/components/Chem'
import { Button, ButtonLink } from '@/components/ui/Button'
import { getQuiz } from '@/data/quizzes'
import { getTopic, getTopicsByQuiz } from '@/data/topics'
import type { Quiz, QuizQuestion } from '@/data/types'
import { paths } from '@/lib/paths'
import { getResultMessage, type QuizResult, type SessionAnswer } from '@/lib/quiz'
import { ResultMolecule } from './ResultMolecule'

interface QuizResultsProps {
  quiz: Quiz
  questions: readonly QuizQuestion[]
  answers: readonly SessionAnswer[]
  result: QuizResult
  onRestart: () => void
}

export function QuizResults({ quiz, questions, answers, result, onRestart }: QuizResultsProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const message = getResultMessage(result.percent)
  const nextTopic = getTopic(quiz.nextTopic)
  const nextQuiz = getQuiz(quiz.nextQuiz)
  const mistakes = answers.flatMap((answer) => {
    const question = questions.find((q) => q.id === answer.questionId)
    return question && !answer.isCorrect ? [{ question, chosen: answer.chosen }] : []
  })

  useEffect(() => {
    window.scrollTo({ top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <div className="animate-page">
      <div className="grid items-center gap-8 md:grid-cols-[18rem_1fr] md:gap-12">
        <ResultMolecule percent={result.percent} answers={answers} />
        <div className="text-center md:text-left">
          <h2 ref={headingRef} tabIndex={-1} className="text-4xl font-extrabold">
            {message.title}
          </h2>
          <p className="mt-2 text-lg text-slate">{message.text}</p>
          <p className="mt-6 font-display text-6xl leading-none font-extrabold text-brand">
            {result.correct}/{result.total}
          </p>
          <dl className="mt-4 flex justify-center gap-7 md:justify-start">
            {[
              { label: 'Wynik', value: `${result.percent}%`, color: 'text-brand' },
              { label: 'Poprawne', value: result.correct, color: 'text-success-ink' },
              { label: 'Błędne', value: result.incorrect, color: 'text-error-ink' },
            ].map(({ label, value, color }) => (
              <div key={label} className="flex gap-1.5">
                <dt className="text-slate">{label}:</dt>
                <dd className={`font-bold ${color}`}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {nextTopic && (
          <ButtonLink to={paths.topic(nextTopic.slug)} className="sm:order-3">
            Następny temat <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        )}
        <Button variant="secondary" onClick={onRestart} className="sm:order-2">
          <RotateCcw aria-hidden="true" className="size-4" /> Powtórz quiz
        </Button>
        <ButtonLink to={paths.quizzes} variant="secondary" className="sm:order-1">
          Wróć do quizów
        </ButtonLink>
      </div>
      <p className="mt-4 text-center text-slate sm:text-right">
        {nextTopic && <>Następny w kolejności: {nextTopic.title}. </>}
        {nextQuiz && (
          <>
            Wolisz od razu kolejny quiz?{' '}
            <Link to={paths.quiz(nextQuiz.id)} className="font-semibold text-brand underline underline-offset-4 hover:text-navy">
              {nextQuiz.title}
            </Link>
          </>
        )}
      </p>

      {mistakes.length > 0 && (
        <section aria-labelledby="do-powtorki" className="mt-14">
          <h3 id="do-powtorki" className="text-2xl font-bold">
            Do powtórki
          </h3>
          <p className="mt-1 text-slate">
            Materiał znajdziesz w:{' '}
            {getTopicsByQuiz(quiz.id).map((topic, i) => (
              <span key={topic.slug}>
                {i > 0 && ', '}
                <Link to={paths.topic(topic.slug)} className="font-medium text-brand underline underline-offset-4 hover:text-navy">
                  {topic.title}
                </Link>
              </span>
            ))}
            .
          </p>
          <ol className="mt-5 divide-y divide-line border-y border-line">
            {mistakes.map(({ question, chosen }) => (
              <li key={question.id} className="py-5">
                <p className="font-semibold">
                  <Rich>{question.text}</Rich>
                </p>
                <p className="mt-2 text-error-ink">
                  Twoja odpowiedź: <Rich>{chosen}</Rich>
                </p>
                <p className="text-success-ink">
                  Poprawna odpowiedź: <Rich>{question.correct}</Rich>
                </p>
                <p className="mt-2 text-slate">
                  <Rich>{question.explanation}</Rich>
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}
