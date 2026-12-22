import { Lightbulb } from 'lucide-react'
import { Chem, Rich } from '@/components/Chem'
import type { Block } from '@/data/types'

export function ContentBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return (
        <p>
          <Rich>{block.text}</Rich>
        </p>
      )

    case 'list': {
      const List = block.ordered ? 'ol' : 'ul'
      return (
        <List className={`space-y-2 pl-6 marker:text-atom ${block.ordered ? 'list-decimal marker:font-bold' : 'list-disc'}`}>
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              <Rich>{item}</Rich>
            </li>
          ))}
        </List>
      )
    }

    case 'eq':
      return (
        <ul className="divide-y divide-line rounded-card border border-line bg-mist px-5">
          {block.items.map(({ expr, note }) => (
            <li key={expr} className="py-3.5">
              <p className="font-display text-lg font-semibold">
                <Chem>{expr}</Chem>
              </p>
              {note && (
                <p className="mt-0.5 text-[0.95rem] text-slate">
                  <Rich>{note}</Rich>
                </p>
              )}
            </li>
          ))}
        </ul>
      )

    case 'table':
      return (
        // Szeroka tabela przewija się we własnym obszarze, także z klawiatury.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        <div role="region" aria-label="Tabela" tabIndex={0} className="relative overflow-x-auto rounded-card border border-line">
          <table className="w-full min-w-max border-collapse text-left text-[0.97rem] sm:min-w-0">
            <caption className="border-b border-line bg-mist px-4 py-3 text-left font-semibold">
              <Rich>{block.caption}</Rich>
            </caption>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="border-b border-line px-4 py-2.5 align-bottom text-sm font-semibold text-slate">
                    <Rich>{cell}</Rich>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join('|')} className="border-b border-line last:border-0">
                  {row.map((cell, i) => (
                    <td key={i} className="max-w-[15rem] px-4 py-3 align-top first:font-medium sm:max-w-none">
                      <Rich>{cell}</Rich>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'note':
      return (
        <aside className="flex gap-3.5 rounded-card bg-sky p-5">
          <Lightbulb aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
          <div>
            <p className="font-semibold">{block.title}</p>
            <p className="mt-1">
              <Rich>{block.text}</Rich>
            </p>
          </div>
        </aside>
      )
  }
}
