import { ArrowLeft } from 'lucide-react'
import { Link, useLoaderData } from 'react-router'
import { QuizPlayer } from '@/components/quiz/QuizPlayer'
import { DifficultyBadge } from '@/components/ui/DifficultyBadge'
import type { Quiz, QuizQuestion } from '@/data/types'
import { usePageMeta } from '@/hooks/usePageMeta'
import { paths } from '@/lib/paths'

export default function QuizPage() {
  const { quiz, questions } = useLoaderData<{ quiz: Quiz; questions: readonly QuizQuestion[] }>()
  usePageMeta(`Quiz: ${quiz.title}`, `${quiz.description} Quiz z chemii z wyjaśnieniami odpowiedzi.`)

  return (
    <div className="shell pt-6 pb-20 sm:pt-10">
      <div className="mx-auto mb-8 max-w-3xl">
        <Link to={paths.quizzes} className="inline-flex items-center gap-1.5 py-2 font-medium text-brand underline-offset-4 hover:underline">
          <ArrowLeft aria-hidden="true" className="size-4" /> Wszystkie quizy
        </Link>
        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
          <h1 className="text-xl font-bold text-slate">{quiz.title}</h1>
          <DifficultyBadge level={quiz.difficulty} />
        </div>
      </div>
      {/* Klucz gwarantuje czysty stan po przejściu do innego quizu. */}
      <QuizPlayer key={quiz.id} quiz={quiz} questions={questions} />
    </div>
  )
}
