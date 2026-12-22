import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { getQuiz, quizzes } from '@/data/quizzes'
import { DIFFICULTY_LABEL } from '@/data/types'
import { paths } from '@/lib/paths'
import { pluralQuestions, pluralQuizzes } from '@/lib/plural'

const featured = ['budowa-atomu', 'kwasy-i-zasady', 'redoks-i-elektrochemia'].flatMap((id) => getQuiz(id) ?? [])

export function QuizzesSection() {
  return (
    <section className="bg-navy text-white">
      <div className="shell grid gap-12 py-20 lg:grid-cols-[1fr_1.35fr] lg:gap-20 lg:py-24">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-white">Sprawdź swoją wiedzę</h2>
          <p className="mt-5 max-w-md text-lg text-sky">
            Po każdej odpowiedzi od razu widzisz, czy była poprawna i dlaczego. Quiz możesz powtarzać, ile chcesz.
          </p>
          <ButtonLink to={paths.quizzes} variant="light" className="mt-8">
            Zobacz {pluralQuizzes(quizzes.length)}
          </ButtonLink>
        </div>
        <ul className="grid gap-4">
          {featured.map((quiz, i) => (
            <li key={quiz.id}>
              <Reveal delay={i * 100}>
                <article className="group relative flex flex-col gap-4 rounded-card bg-white p-5 text-navy transition duration-300 ease-out-soft hover:bg-sky sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div>
                    <h3 className="text-xl font-bold">{quiz.title}</h3>
                    <p className="mt-1 text-slate">
                      Poziom {DIFFICULTY_LABEL[quiz.difficulty].toLowerCase()}, {pluralQuestions(quiz.questionCount)}
                    </p>
                  </div>
                  <Link
                    to={paths.quiz(quiz.id)}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-control bg-brand px-5 font-semibold text-white transition group-hover:bg-navy after:absolute after:inset-0 after:rounded-card"
                  >
                    Rozwiąż quiz
                    <span className="sr-only">: {quiz.title}</span>
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
