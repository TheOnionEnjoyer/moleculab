import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { CategoryGlyph } from '@/components/molecule/CategoryGlyph'
import { DifficultyBadge } from '@/components/ui/DifficultyBadge'
import { getCategory } from '@/data/categories'
import type { Quiz } from '@/data/types'
import { paths } from '@/lib/paths'
import { pluralQuestions } from '@/lib/plural'
import type { QuizScore } from '@/lib/progress'

export function QuizCard({ quiz, best, inProgress }: { quiz: Quiz; best?: QuizScore; inProgress: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition duration-200 ease-out-soft hover:border-bond hover:shadow-lift">
      <div className="flex items-center justify-between gap-4 bg-mist px-5 py-4 transition-colors duration-300 group-hover:bg-sky">
        <CategoryGlyph id={quiz.category} className="h-20 w-24" />
        <p className="text-right text-sm text-slate">
          Klasa {quiz.classLevel}
          <br />
          {getCategory(quiz.category).title}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-xl leading-snug font-bold">{quiz.title}</h2>
        <p className="mt-1.5 text-[0.97rem] text-slate">{quiz.description}</p>
        <div className="mt-4 mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate">
          <DifficultyBadge level={quiz.difficulty} />
          <span>{pluralQuestions(quiz.questionCount)}</span>
          {best && (
            <span className="font-medium text-success-ink">
              Najlepszy wynik: {best.correct}/{best.total}
            </span>
          )}
        </div>
        <Link
          to={paths.quiz(quiz.id)}
          className="mt-auto inline-flex min-h-11 items-center justify-between gap-2 rounded-control bg-brand px-4 py-2 font-semibold text-white transition group-hover:bg-navy after:absolute after:inset-0 after:rounded-card"
        >
          {inProgress ? 'Kontynuuj quiz' : 'Rozpocznij quiz'}
          <span className="sr-only">: {quiz.title}</span>
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}
