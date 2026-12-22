import type { QuizQuestion } from '../types'

type Draft = Omit<QuizQuestion, 'id'>

/** Nadaje pytaniom stabilne identyfikatory w obrębie quizu. */
export function defineQuestions(quizId: string, drafts: readonly Draft[]): readonly QuizQuestion[] {
  return drafts.map((draft, index) => ({ id: `${quizId}-${index + 1}`, ...draft }))
}
