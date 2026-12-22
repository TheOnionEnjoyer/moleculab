import { ArrowRight, Check, ListChecks } from 'lucide-react'
import { Link } from 'react-router'
import { DifficultyBadge } from '@/components/ui/DifficultyBadge'
import type { Topic } from '@/data/types'
import { paths } from '@/lib/paths'

export function TopicCard({ topic, completed, showClass = false }: { topic: Topic; completed: boolean; showClass?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col rounded-card border border-line bg-white p-5 transition duration-200 ease-out-soft hover:border-bond hover:shadow-lift">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <DifficultyBadge level={topic.difficulty} />
        {showClass && <span className="text-sm font-medium text-slate">Klasa {topic.classLevel}</span>}
        {completed && (
          <span className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-success-ink">
            <Check aria-hidden="true" className="size-4" /> Przerobiony
          </span>
        )}
      </div>
      <h3 className="text-xl leading-snug font-bold">{topic.title}</h3>
      <p className="mt-1.5 mb-5 text-[0.97rem] text-slate">{topic.description}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <Link
          to={paths.topic(topic.slug)}
          className="inline-flex items-center gap-1.5 font-semibold text-brand after:absolute after:inset-0 after:rounded-card"
        >
          Przejdź do tematu
          <span className="sr-only">: {topic.title}</span>
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <span className="inline-flex items-center gap-1.5 text-sm text-slate">
          <ListChecks aria-hidden="true" className="size-4" /> Quiz dostępny
        </span>
      </div>
    </article>
  )
}
