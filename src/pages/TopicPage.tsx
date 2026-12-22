import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Link, useLoaderData } from 'react-router'
import { CategoryGlyph } from '@/components/molecule/CategoryGlyph'
import { TopicArticle } from '@/components/topics/TopicArticle'
import { getTableOfContents } from '@/components/topics/tableOfContents'
import { Button, ButtonLink } from '@/components/ui/Button'
import { DifficultyBadge } from '@/components/ui/DifficultyBadge'
import { getCategory } from '@/data/categories'
import { getQuiz } from '@/data/quizzes'
import { getAdjacentTopics } from '@/data/topics'
import type { Topic, TopicContent } from '@/data/types'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useProgress } from '@/hooks/useProgress'
import { paths } from '@/lib/paths'
import { pluralQuestions } from '@/lib/plural'
import { progressStore } from '@/lib/progress'

export default function TopicPage() {
  const { topic, content } = useLoaderData<{ topic: Topic; content: TopicContent }>()
  const isCompleted = useProgress().completedTopics.includes(topic.slug)
  const { previous, next } = getAdjacentTopics(topic.slug)
  const quiz = getQuiz(topic.quizId)
  const tableOfContents = getTableOfContents(content)

  usePageMeta(topic.title, topic.description)

  return (
    <article>
      <header className="bg-sky">
        <div className="shell flex items-center justify-between gap-8 py-10 sm:py-14">
          <div>
            <nav aria-label="Okruszki">
              <ol className="flex flex-wrap items-center gap-x-2 text-[0.95rem] font-medium text-slate">
                <li>
                  <Link to={paths.topics} className="inline-block py-1.5 text-brand underline-offset-4 hover:underline">
                    Tematy
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to={paths.category(topic.category)} className="inline-block py-1.5 text-brand underline-offset-4 hover:underline">
                    {getCategory(topic.category).title}
                  </Link>
                </li>
              </ol>
            </nav>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{topic.title}</h1>
            <div className="mt-4 flex items-center gap-3">
              <span className="rounded-md bg-white px-2 py-0.5 text-sm font-medium">Klasa {topic.classLevel}</span>
              <DifficultyBadge level={topic.difficulty} />
            </div>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl">{content.intro}</p>
          </div>
          <CategoryGlyph id={topic.category} className="hidden w-52 shrink-0 lg:block" />
        </div>
      </header>

      <div className="shell grid gap-10 py-12 lg:grid-cols-[14rem_minmax(0,46rem)] lg:gap-16 lg:py-16">
        <nav aria-label="Spis treści" className="rounded-card border border-line p-5 lg:sticky lg:top-28 lg:self-start lg:rounded-none lg:border-0 lg:p-0">
          <p className="font-semibold">Na tej stronie</p>
          <ul className="mt-2 text-[0.97rem]">
            {tableOfContents.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="block py-1.5 text-slate transition hover:text-brand hover:underline hover:underline-offset-4">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <TopicArticle content={content} />

          {quiz && (
            <section aria-labelledby="sprawdz-sie" className="mt-12 rounded-panel bg-sky p-6 sm:p-8">
              <h2 id="sprawdz-sie" className="text-2xl font-bold">
                Sprawdź, ile pamiętasz
              </h2>
              <p className="mt-1.5 text-slate">
                Quiz „{quiz.title}”, {pluralQuestions(quiz.questionCount)}. Od razu zobaczysz wyjaśnienia.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to={paths.quiz(quiz.id)}>Rozwiąż quiz</ButtonLink>
                <Button variant="secondary" aria-pressed={isCompleted} onClick={() => progressStore.toggleTopic(topic.slug)}>
                  {isCompleted && <Check aria-hidden="true" className="size-4 text-success" />}
                  {isCompleted ? 'Temat przerobiony' : 'Oznacz jako przerobiony'}
                </Button>
              </div>
            </section>
          )}

          <nav aria-label="Sąsiednie tematy" className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
            {previous && (
              <Link to={paths.topic(previous.slug)} className="group rounded-control py-2">
                <span className="flex items-center gap-1.5 text-sm text-slate">
                  <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-1" /> Poprzedni temat
                </span>
                <span className="mt-0.5 block font-display text-lg font-bold text-brand">{previous.title}</span>
              </Link>
            )}
            {next && (
              <Link to={paths.topic(next.slug)} className="group rounded-control py-2 sm:col-start-2 sm:text-right">
                <span className="flex items-center gap-1.5 text-sm text-slate sm:justify-end">
                  Następny temat <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-0.5 block font-display text-lg font-bold text-brand">{next.title}</span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  )
}
