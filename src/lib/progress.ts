import type { QuizSession } from './quiz'

/**
 * Postępy w nauce przechowywane wyłącznie w localStorage tej przeglądarki.
 * Nic nie jest wysyłane na serwer.
 */
const STORAGE_KEY = 'moleculab:postepy'

export interface QuizScore {
  correct: number
  total: number
}

export interface Progress {
  completedTopics: string[]
  bestScores: Record<string, QuizScore>
  /** Niedokończone podejścia do quizów. */
  sessions: Record<string, QuizSession>
}

const EMPTY: Progress = { completedTopics: [], bestScores: {}, sessions: {} }

function read(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed: unknown = JSON.parse(raw)
    return typeof parsed === 'object' && parsed !== null ? { ...EMPTY, ...parsed } : EMPTY
  } catch {
    // Brak dostępu do pamięci lub uszkodzone dane: strona działa dalej bez zapisu.
    return EMPTY
  }
}

let current = read()
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((listener) => listener())
}

function update(next: Progress) {
  current = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Pamięć niedostępna lub pełna: stan zostaje tylko do zamknięcia karty.
  }
  notify()
}

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return
  current = read()
  notify()
}

export const progressStore = {
  get: () => current,

  subscribe(listener: () => void) {
    if (listeners.size === 0) window.addEventListener('storage', onStorage)
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0) window.removeEventListener('storage', onStorage)
    }
  },

  toggleTopic(slug: string) {
    const done = current.completedTopics.includes(slug)
    update({
      ...current,
      completedTopics: done ? current.completedTopics.filter((s) => s !== slug) : [...current.completedTopics, slug],
    })
  },

  saveSession(quizId: string, session: QuizSession) {
    update({ ...current, sessions: { ...current.sessions, [quizId]: session } })
  },

  /** Kończy podejście: usuwa zapisany stan i zachowuje lepszy z wyników. */
  finishQuiz(quizId: string, score: QuizScore) {
    const sessions = Object.fromEntries(Object.entries(current.sessions).filter(([id]) => id !== quizId))
    const best = current.bestScores[quizId]
    const isBetter = !best || score.correct / score.total > best.correct / best.total
    update({
      ...current,
      sessions,
      bestScores: isBetter ? { ...current.bestScores, [quizId]: score } : current.bestScores,
    })
  },

  clear() {
    current = EMPTY
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // jw.
    }
    notify()
  },
}
