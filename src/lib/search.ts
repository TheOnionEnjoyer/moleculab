import { getCategory } from '@/data/categories'
import type { Quiz, Topic } from '@/data/types'

/** Małe litery, bez polskich znaków i znaków specjalnych. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replaceAll('ł', 'l')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

interface Field {
  words: string[]
  weight: number
}

export interface SearchEntry<T> {
  item: T
  fields: Field[]
}

const MIN_STEM = 4

/**
 * Ocena dopasowania jednego słowa zapytania do pola:
 * pełny początek słowa liczy się bardziej niż wspólny rdzeń.
 * Rdzeń (słowo bez dwóch ostatnich liter) pozwala znaleźć „kwasy” po wpisaniu „kwasów”.
 */
function scoreToken(token: string, fields: readonly Field[]): number {
  const stem = token.slice(0, Math.max(MIN_STEM, token.length - 2))
  let best = 0
  for (const { words, weight } of fields) {
    for (const word of words) {
      if (word === token) best = Math.max(best, weight * 1.2)
      else if (word.startsWith(token)) best = Math.max(best, weight)
      else if (token.length > MIN_STEM && word.startsWith(stem)) best = Math.max(best, weight * 0.5)
    }
  }
  return best
}

/** Zwraca elementy pasujące do wszystkich słów zapytania, od najtrafniejszych. */
export function search<T>(entries: readonly SearchEntry<T>[], query: string): T[] {
  const tokens = normalize(query).split(' ').filter(Boolean)
  if (tokens.length === 0) return entries.map((entry) => entry.item)

  return entries
    .map((entry) => {
      const scores = tokens.map((token) => scoreToken(token, entry.fields))
      return { item: entry.item, score: scores.includes(0) ? 0 : scores.reduce((a, b) => a + b, 0) }
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.item)
}

const field = (weight: number, ...texts: string[]): Field => ({
  weight,
  words: texts.flatMap((text) => normalize(text).split(' ')),
})

export function indexTopics(topics: readonly Topic[]): SearchEntry<Topic>[] {
  return topics.map((topic) => ({
    item: topic,
    fields: [
      field(10, topic.title),
      field(6, ...topic.keywords),
      field(4, getCategory(topic.category).title),
      field(2, topic.description),
    ],
  }))
}

export function indexQuizzes(quizzes: readonly Quiz[], topics: readonly Topic[]): SearchEntry<Quiz>[] {
  return quizzes.map((quiz) => ({
    item: quiz,
    fields: [
      field(10, quiz.title),
      field(6, ...quiz.keywords),
      field(5, ...topics.filter((t) => t.quizId === quiz.id).map((t) => t.title)),
      field(4, getCategory(quiz.category).title),
      field(2, quiz.description),
    ],
  }))
}
