import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import type { ClassLevel, Topic } from '@/data/types'
import { pluralTopics } from '@/lib/plural'
import { TopicCard } from './TopicCard'

const classLead: Record<ClassLevel, string> = {
  1: 'Fundamenty: atom, wiązania i pierwsze równania.',
  2: 'Roztwory, kwasy, zasady, sole i obliczenia.',
  3: 'Redoks, równowaga i początek chemii organicznej.',
  4: 'Związki ważne dla życia, polimery i powtórka.',
}

interface ClassSectionProps {
  level: ClassLevel
  topics: readonly Topic[]
  completed: readonly string[]
  defaultOpen: boolean
}

export function ClassSection({ level, topics, completed, defaultOpen }: ClassSectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  const done = topics.filter((t) => completed.includes(t.slug)).length

  return (
    <section aria-labelledby={`${id}-heading`} id={`klasa-${level}`} className="border-t border-line py-8 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-10 lg:py-12">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 id={`${id}-heading`} className="text-3xl font-extrabold">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-list`}
            onClick={() => setOpen(!open)}
            className="flex w-full items-center justify-between gap-3 text-left"
          >
            Klasa {level}
            <span className="grid size-10 place-items-center rounded-control bg-sky text-brand transition hover:bg-bond">
              <ChevronDown aria-hidden="true" className={`size-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            </span>
          </button>
        </h2>
        <p className="mt-2 text-slate">{classLead[level]}</p>
        <p className="mt-2 text-sm font-medium text-brand">
          {pluralTopics(topics.length)}
          {done > 0 && `, przerobione: ${done}`}
        </p>
      </div>
      <div
        id={`${id}-list`}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out-soft ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className={`-mx-2 min-h-0 px-2 ${open ? '' : 'overflow-hidden'}`}>
          <ul className="grid gap-4 pt-6 sm:grid-cols-2 lg:pt-0">
            {topics.map((topic) => (
              <li key={topic.slug}>
                <TopicCard topic={topic} completed={completed.includes(topic.slug)} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
