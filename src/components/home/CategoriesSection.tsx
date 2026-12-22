import { Link } from 'react-router'
import { CategoryGlyph } from '@/components/molecule/CategoryGlyph'
import { Reveal } from '@/components/ui/Reveal'
import { categories } from '@/data/categories'
import { topics } from '@/data/topics'
import type { CategoryId } from '@/data/types'
import { paths } from '@/lib/paths'
import { pluralTopics } from '@/lib/plural'

const featured = categories.filter((category) => category.id !== 'podstawy')

const countTopics = (id: CategoryId) => topics.filter((topic) => topic.category === id).length

export function CategoriesSection() {
  return (
    <section className="shell py-20 lg:py-28">
      <h2 className="text-4xl font-extrabold tracking-tight">Kategorie tematyczne</h2>
      <p className="mt-3 max-w-xl text-lg text-slate">Zacznij od działu, który właśnie przerabiasz, albo od tego, który sprawia Ci kłopot.</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((category, i) => {
          const wide = category.id === 'organiczna'
          return (
            <li key={category.id} className={wide ? 'lg:col-span-2' : ''}>
              <Reveal delay={(i % 3) * 80} className="h-full">
                <Link
                  to={paths.category(category.id)}
                  className={`group flex h-full items-center gap-5 rounded-card p-5 transition duration-300 ease-out-soft hover:shadow-lift ${
                    wide ? 'bg-sky lg:px-8' : 'border border-line bg-white hover:border-bond'
                  }`}
                >
                  <CategoryGlyph
                    id={category.id}
                    className={`shrink-0 transition-transform duration-500 ease-out-soft group-hover:-rotate-3 group-hover:scale-105 ${wide ? 'w-24 lg:w-32' : 'w-24'}`}
                  />
                  <span>
                    <span className={`block font-display leading-tight font-bold ${wide ? 'text-xl lg:text-2xl' : 'text-xl'}`}>{category.title}</span>
                    <span className="mt-1 block text-[0.95rem] text-slate">{category.description}</span>
                    <span className="mt-2 block text-sm font-semibold text-brand">{pluralTopics(countTopics(category.id))}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
