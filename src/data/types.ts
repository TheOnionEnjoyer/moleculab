export type ClassLevel = 1 | 2 | 3 | 4
export type Difficulty = 'podstawowy' | 'rozszerzony'

export const CLASS_LEVELS: readonly ClassLevel[] = [1, 2, 3, 4]

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  podstawowy: 'Podstawowy',
  rozszerzony: 'Rozszerzony',
}

export type CategoryId =
  | 'podstawy'
  | 'atom'
  | 'uklad-okresowy'
  | 'wiazania'
  | 'reakcje'
  | 'obliczenia'
  | 'kwasy-zasady'
  | 'sole'
  | 'organiczna'

export interface Category {
  id: CategoryId
  title: string
  description: string
}

/** Metadane tematu – wystarczają do listy, wyszukiwarki i nawigacji. */
export interface Topic {
  slug: string
  title: string
  classLevel: ClassLevel
  difficulty: Difficulty
  category: CategoryId
  description: string
  /** Synonimy, odmiany i wzory uwzględniane przez wyszukiwarkę. */
  keywords: readonly string[]
  /** Quiz, który sprawdza wiedzę z tego tematu. */
  quizId: string
}

/** Teksty w treści mogą zawierać **pogrubienia** i $zapis chemiczny$ (zob. lib/chem.ts). */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: readonly string[]; ordered?: boolean }
  | { type: 'eq'; items: readonly { expr: string; note?: string }[] }
  | { type: 'table'; caption: string; head: readonly string[]; rows: readonly (readonly string[])[] }
  | { type: 'note'; title: string; text: string }

export interface TopicSection {
  heading: string
  blocks: readonly Block[]
}

export interface TopicContent {
  intro: string
  sections: readonly TopicSection[]
  definitions: readonly { term: string; text: string }[]
  formulas?: readonly { expr: string; text: string }[]
  examples: readonly { problem: string; steps: readonly string[]; answer: string }[]
  summary: readonly string[]
}

export interface Quiz {
  id: string
  title: string
  description: string
  classLevel: ClassLevel
  difficulty: Difficulty
  category: CategoryId
  keywords: readonly string[]
  questionCount: number
  /** Dokąd prowadzi „Następny temat” na ekranie wyniku. */
  nextTopic: string
  /** Kolejny quiz w ścieżce nauki. */
  nextQuiz: string
}

export interface QuizQuestion {
  id: string
  text: string
  /** Opcjonalne równanie lub wzór wyświetlany pod treścią pytania. */
  formula?: string
  correct: string
  distractors: readonly string[]
  explanation: string
}
