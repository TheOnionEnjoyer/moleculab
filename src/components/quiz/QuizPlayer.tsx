import type { Quiz, QuizQuestion } from '@/data/types'
import { useQuizSession } from '@/hooks/useQuizSession'
import { QuestionForm } from './QuestionForm'
import { QuizProgress } from './QuizProgress'
import { QuizResults } from './QuizResults'

export function QuizPlayer({ quiz, questions }: { quiz: Quiz; questions: readonly QuizQuestion[] }) {
  const { session, dispatch, restart, result, resumedAt } = useQuizSession(quiz.id, questions)
  const question = questions[session.index]
  if (!question) return null

  if (session.phase === 'finished') {
    return <QuizResults quiz={quiz} questions={questions} answers={session.answers} result={result} onRestart={restart} />
  }

  return (
    <div className="mx-auto max-w-3xl">
      <QuizProgress current={session.index} total={questions.length} answers={session.answers} />
      {session.index === resumedAt && (
        <p className="mt-6 rounded-card bg-sky px-4 py-3">
          Wracasz do rozpoczętego quizu.{' '}
          <button type="button" onClick={restart} className="font-semibold text-brand underline underline-offset-4 hover:text-navy">
            Zacznij od nowa
          </button>
        </p>
      )}
      <div className="mt-9">
        <QuestionForm
          key={question.id}
          question={question}
          options={session.options[question.id] ?? []}
          selected={session.selected}
          checked={session.phase === 'checked'}
          isLast={session.index === questions.length - 1}
          focusOnMount={session.index > 0 && session.index !== resumedAt}
          onSelect={(option) => dispatch({ type: 'select', option })}
          onCheck={() => dispatch({ type: 'check' })}
          onNext={() => dispatch({ type: 'next' })}
        />
      </div>
    </div>
  )
}
