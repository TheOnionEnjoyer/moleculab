import type { Category, CategoryId } from './types'

export const categories: readonly Category[] = [
  {
    id: 'podstawy',
    title: 'Podstawy i powtórki',
    description: 'Pojęcia, od których wszystko się zaczyna, i przegląd najważniejszych zagadnień.',
  },
  {
    id: 'atom',
    title: 'Budowa atomu',
    description: 'Protony, neutrony, elektrony i izotopy.',
  },
  {
    id: 'uklad-okresowy',
    title: 'Układ okresowy',
    description: 'Jak czytać tablicę pierwiastków i przewidywać ich właściwości.',
  },
  {
    id: 'wiazania',
    title: 'Wiązania chemiczne',
    description: 'Co trzyma atomy razem i jak liczyć stopnie utlenienia.',
  },
  {
    id: 'reakcje',
    title: 'Reakcje chemiczne',
    description: 'Równania, redoks, szybkość i równowaga.',
  },
  {
    id: 'obliczenia',
    title: 'Obliczenia i roztwory',
    description: 'Mole, stechiometria, stężenia i rozpuszczalność.',
  },
  {
    id: 'kwasy-zasady',
    title: 'Kwasy i zasady',
    description: 'Dysocjacja, odczyn, pH i typowe reakcje.',
  },
  {
    id: 'sole',
    title: 'Sole',
    description: 'Nazwy, otrzymywanie i reakcje w roztworach.',
  },
  {
    id: 'organiczna',
    title: 'Chemia organiczna',
    description: 'Od węglowodorów po białka, cukry, tłuszcze i polimery.',
  },
]

export function getCategory(id: CategoryId): Category {
  const category = categories.find((c) => c.id === id)
  if (!category) throw new Error(`Nieznana kategoria: ${id}`)
  return category
}
