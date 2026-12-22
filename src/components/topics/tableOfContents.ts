import type { TopicContent } from '@/data/types'

/** Kotwice odpowiadają identyfikatorom sekcji w TopicArticle. */
export function getTableOfContents(content: TopicContent) {
  return [
    ...content.sections.map((section, i) => ({ id: `sekcja-${i + 1}`, label: section.heading })),
    { id: 'definicje', label: 'Definicje' },
    ...(content.formulas ? [{ id: 'wzory', label: 'Wzory' }] : []),
    { id: 'przyklady', label: 'Przykłady' },
    { id: 'podsumowanie', label: 'Zapamiętaj' },
  ]
}
