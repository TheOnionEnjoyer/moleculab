import { useMemo, useState } from 'react'
import { ClassSection } from '@/components/topics/ClassSection'
import { TopicCard } from '@/components/topics/TopicCard'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { FilterGroup } from '@/components/ui/FilterGroup'
import { PageHeader } from '@/components/ui/PageHeader'
import { SearchField } from '@/components/ui/SearchField'
import { categories } from '@/data/categories'
import { getTopicsByClass, topics } from '@/data/topics'
import { CLASS_LEVELS } from '@/data/types'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useProgress } from '@/hooks/useProgress'
import { useUrlQuery } from '@/hooks/useUrlQuery'
import { pluralTopics } from '@/lib/plural'
import { indexTopics, search } from '@/lib/search'

const topicIndex = indexTopics(topics)
const categoryOptions = categories.map(({ id, title }) => ({ value: id, label: title }))

export default function TopicsPage() {
  usePageMeta('Tematy', 'Zagadnienia z chemii dla klas 1–4: od budowy atomu po polimery. Definicje, wzory i przykłady krok po kroku.')

  const { query, setQuery, getFilter, setFilter, clearAll } = useUrlQuery()
  const { completedTopics } = useProgress()
  // Na telefonie zaczynamy od rozwiniętej klasy 1, żeby strona nie była zbyt długa.
  const [isWide] = useState(() => window.matchMedia('(min-width: 48rem)').matches)

  const category = categories.find((c) => c.id === getFilter('kategoria'))?.id ?? null
  const isFiltering = query.trim() !== '' || category !== null
  const results = useMemo(
    () => search(topicIndex, query).filter((topic) => !category || topic.category === category),
    [query, category],
  )

  return (
    <>
      <PageHeader
        title="Tematy"
        lead="Materiały do nauki i powtórek. Podział na klasy jest orientacyjny: kolejność w Twojej szkole może być inna i zależy od programu oraz podręcznika."
      >
        <div className="mt-8 max-w-2xl">
          <SearchField
            label="Znajdź temat"
            placeholder="Czego chcesz się nauczyć? Np. kwasy, sole, wiązania chemiczne…"
            value={query}
            onChange={setQuery}
          />
        </div>
      </PageHeader>

      <div className="shell py-10">
        <FilterGroup label="Kategoria" options={categoryOptions} selected={category} onSelect={(value) => setFilter('kategoria', value)} />

        <p role="status" className={isFiltering ? 'mt-8 font-medium text-slate' : 'sr-only'}>
          {isFiltering ? `Znaleziono: ${pluralTopics(results.length)}` : ''}
        </p>

        {!isFiltering ? (
          <div className="mt-10">
            {CLASS_LEVELS.map((level) => (
              <ClassSection
                key={level}
                level={level}
                topics={getTopicsByClass(level)}
                completed={completedTopics}
                defaultOpen={isWide || level === 1}
              />
            ))}
          </div>
        ) : results.length > 0 ? (
          <>
            <h2 className="sr-only">Wyniki wyszukiwania</h2>
            <ul className="mt-4 grid gap-4 pb-10 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((topic) => (
                <li key={topic.slug}>
                  <TopicCard topic={topic} completed={completedTopics.includes(topic.slug)} showClass />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <EmptyState title="Nie mamy jeszcze takiego tematu" text="Sprawdź pisownię, użyj krótszego hasła albo przejrzyj wszystkie tematy.">
            <Button variant="secondary" onClick={clearAll}>
              Pokaż wszystkie tematy
            </Button>
          </EmptyState>
        )}
      </div>
    </>
  )
}
