import type { ReactNode } from 'react'
import { Chem, Rich } from '@/components/Chem'
import type { TopicContent } from '@/data/types'
import { ContentBlock } from './ContentBlock'

function ArticleSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-4 text-2xl font-bold sm:text-[1.7rem]">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

export function TopicArticle({ content }: { content: TopicContent }) {
  return (
    <div className="space-y-12 text-[1.06rem] leading-relaxed">
      {content.sections.map((section, i) => (
        <ArticleSection key={section.heading} id={`sekcja-${i + 1}`} title={section.heading}>
          {section.blocks.map((block, j) => (
            <ContentBlock key={j} block={block} />
          ))}
        </ArticleSection>
      ))}

      <ArticleSection id="definicje" title="Najważniejsze definicje">
        <dl className="divide-y divide-line border-y border-line">
          {content.definitions.map(({ term, text }) => (
            <div key={term} className="py-4 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
              <dt className="font-semibold text-brand">{term}</dt>
              <dd>
                <Rich>{text}</Rich>
              </dd>
            </div>
          ))}
        </dl>
      </ArticleSection>

      {content.formulas && (
        <ArticleSection id="wzory" title="Ważne wzory">
          <ul className="grid gap-3">
            {content.formulas.map(({ expr, text }) => (
              <li key={expr} className="rounded-card border border-line px-5 py-4">
                <p className="overflow-x-auto py-1 font-display text-xl font-semibold text-brand">
                  <Chem>{expr}</Chem>
                </p>
                <p className="mt-1 text-[0.97rem] text-slate">
                  <Rich>{text}</Rich>
                </p>
              </li>
            ))}
          </ul>
        </ArticleSection>
      )}

      <ArticleSection id="przyklady" title={content.examples.length > 1 ? 'Przykłady krok po kroku' : 'Przykład krok po kroku'}>
        {content.examples.map((example) => (
          <div key={example.problem} className="overflow-hidden rounded-card border border-line">
            <p className="bg-mist px-5 py-4 font-semibold">
              <Rich>{example.problem}</Rich>
            </p>
            <ol className="list-decimal space-y-2 py-4 pr-5 pl-11 marker:font-bold marker:text-atom">
              {example.steps.map((step) => (
                <li key={step} className="pl-1">
                  <Rich>{step}</Rich>
                </li>
              ))}
            </ol>
            <p className="border-t border-line px-5 py-4">
              <span className="font-semibold text-brand">Odpowiedź: </span>
              <Rich>{example.answer}</Rich>
            </p>
          </div>
        ))}
      </ArticleSection>

      <section aria-labelledby="podsumowanie" className="rounded-panel bg-navy p-6 text-white sm:p-8">
        <h2 id="podsumowanie" className="text-2xl font-bold text-white">
          Zapamiętaj
        </h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 marker:text-bond">
          {content.summary.map((item) => (
            <li key={item} className="pl-1">
              <Rich>{item}</Rich>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
