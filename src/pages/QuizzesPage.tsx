import { useMemo } from 'react'
import { QuizCard } from '@/components/quiz/QuizCard'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { FilterGroup } from '@/components/ui/FilterGroup'
import { PageHeader } from '@/components/ui/PageHeader'
import { SearchField } from '@/components/ui/SearchField'
import { quizzes } from '@/data/quizzes'
import { topics } from '@/data/topics'
import { CLASS_LEVELS, type Difficulty } from '@/data/types'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useProgress } from '@/hooks/useProgress'
import { useUrlQuery } from '@/hooks/useUrlQuery'
import { pluralQuizzes } from '@/lib/plural'
import { indexQuizzes, search } from '@/lib/search'

const quizIndex = indexQuizzes(quizzes, topics)
const classOptions = CLASS_LEVELS.map((level) => ({ value: String(level), label: `Klasa ${level}` }))
const difficultyOptions: { value: Difficulty; label: string }[] = [
  { value: 'podstawowy', label: 'Poziom podstawowy' },
  { value: 'rozszerzony', label: 'Poziom rozszerzony' },
]

export default function QuizzesPage() {
  usePageMeta('Quizy', 'Interaktywne quizy z chemii z wyjaśnieniami odpowiedzi. Wybierz klasę i poziom, a potem sprawdź swoją wiedzę.')

  const { query, setQuery, getFilter, setFilter, clearAll } = useUrlQuery()
  const { bestScores, sessions } = useProgress()
  const classFilter = getFilter('klasa')
  const difficulty = getFilter('poziom')

  const results = useMemo(
    () =>
      search(quizIndex, query).filter(
        (quiz) => (!classFilter || String(quiz.classLevel) === classFilter) && (!difficulty || quiz.difficulty === difficulty),
      ),
    [query, classFilter, difficulty],
  )

  return (
    <>
      <PageHeader title="Quizy" lead="Krótkie zestawy pytań z wyjaśnieniami. Możesz przerwać w dowolnym momencie i wrócić później w tej samej przeglądarce.">
        <div className="mt-8 max-w-2xl">
          <SearchField label="Znajdź quiz" placeholder="Np. budowa atomu, mol, alkohole…" value={query} onChange={setQuery} />
        </div>
      </PageHeader>

      <div className="shell py-10">
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <FilterGroup label="Klasa" options={classOptions} selected={classFilter} onSelect={(value) => setFilter('klasa', value)} />
          <FilterGroup label="Poziom" options={difficultyOptions} selected={difficulty} onSelect={(value) => setFilter('poziom', value)} />
        </div>

        <p role="status" className="mt-8 font-medium text-slate">
          {pluralQuizzes(results.length)}
        </p>

        {results.length > 0 ? (
          <ul className="mt-4 grid gap-5 pb-10 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((quiz) => (
              <li key={quiz.id}>
                <QuizCard quiz={quiz} best={bestScores[quiz.id]} inProgress={quiz.id in sessions} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="Brak quizów dla tych kryteriów" text="Zmień filtry lub wpisz inne hasło.">
            <Button variant="secondary" onClick={clearAll}>
              Pokaż wszystkie quizy
            </Button>
          </EmptyState>
        )}
      </div>
    </>
  )
}
