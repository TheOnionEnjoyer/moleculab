import type { QuizQuestion } from '@/data/types'

export interface SessionAnswer {
  questionId: string
  chosen: string
  isCorrect: boolean
}

/** Stan jednego podejścia do quizu. Da się go zapisać w localStorage. */
export interface QuizSession {
  /** Kolejność odpowiedzi dla każdego pytania, ustalona na początku podejścia. */
  options: Record<string, string[]>
  answers: SessionAnswer[]
  index: number
  selected: string | null
  phase: 'answering' | 'checked' | 'finished'
}

export type QuizAction =
  | { type: 'select'; option: string }
  | { type: 'check' }
  | { type: 'next' }
  | { type: 'restart'; session: QuizSession }

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const a = result[i] as T
    result[i] = result[j] as T
    result[j] = a
  }
  return result
}

export function createSession(questions: readonly QuizQuestion[], random = Math.random): QuizSession {
  return {
    options: Object.fromEntries(questions.map((q) => [q.id, shuffle([q.correct, ...q.distractors], random)])),
    answers: [],
    index: 0,
    selected: null,
    phase: 'answering',
  }
}

/** Zapisane podejście jest ważne tylko wtedy, gdy pasuje do aktualnej treści quizu. */
export function isSessionValid(session: QuizSession, questions: readonly QuizQuestion[]): boolean {
  return (
    session.index < questions.length &&
    session.answers.length <= questions.length &&
    questions.every((q) => {
      const options = session.options[q.id]
      const expected = [q.correct, ...q.distractors]
      return options?.length === expected.length && expected.every((o) => options.includes(o))
    })
  )
}

export function createQuizReducer(questions: readonly QuizQuestion[]) {
  return function reducer(session: QuizSession, action: QuizAction): QuizSession {
    if (action.type === 'restart') return action.session

    const question = questions[session.index]
    if (!question) return session

    switch (action.type) {
      case 'select':
        return session.phase === 'answering' ? { ...session, selected: action.option } : session

      case 'check': {
        // Warunek na fazę chroni przed wielokrotnym zaliczeniem tej samej odpowiedzi.
        if (session.phase !== 'answering' || session.selected === null) return session
        const answer: SessionAnswer = {
          questionId: question.id,
          chosen: session.selected,
          isCorrect: session.selected === question.correct,
        }
        return { ...session, answers: [...session.answers, answer], phase: 'checked' }
      }

      case 'next':
        if (session.phase !== 'checked') return session
        return session.index === questions.length - 1
          ? { ...session, phase: 'finished' }
          : { ...session, index: session.index + 1, selected: null, phase: 'answering' }
    }
  }
}

export interface QuizResult {
  correct: number
  incorrect: number
  total: number
  percent: number
}

export function getResult(session: QuizSession, total: number): QuizResult {
  const correct = session.answers.filter((a) => a.isCorrect).length
  return { correct, incorrect: total - correct, total, percent: Math.round((correct / total) * 100) }
}

export function getResultMessage(percent: number): { title: string; text: string } {
  if (percent === 100) return { title: 'Komplet punktów!', text: 'Ten temat masz opanowany. Możesz śmiało iść dalej.' }
  if (percent >= 80) return { title: 'Świetna robota!', text: 'Bardzo dobrze znasz ten temat. Rzuć okiem na pytania, które sprawiły kłopot.' }
  if (percent >= 50) return { title: 'Dobry wynik!', text: 'Podstawy już są. Warto jeszcze powtórzyć kilka zagadnień.' }
  return { title: 'Dobry początek!', text: 'Wróć na chwilę do materiału i spróbuj ponownie. Każde podejście coś utrwala.' }
}
