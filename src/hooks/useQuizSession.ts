import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import type { QuizQuestion } from '@/data/types'
import { progressStore } from '@/lib/progress'
import { createQuizReducer, createSession, getResult, isSessionValid } from '@/lib/quiz'

/** Prowadzi podejście do quizu i na bieżąco zapisuje je w przeglądarce. */
export function useQuizSession(quizId: string, questions: readonly QuizQuestion[]) {
  const [saved] = useState(() => {
    const session = progressStore.get().sessions[quizId]
    return session && isSessionValid(session, questions) ? session : undefined
  })
  const reducer = useMemo(() => createQuizReducer(questions), [questions])
  const [session, dispatch] = useReducer(reducer, saved, (initial) => initial ?? createSession(questions))
  /** Numer pytania, od którego wznowiono podejście, albo null. */
  const [resumedAt, setResumedAt] = useState(saved && saved.answers.length > 0 ? saved.index : null)

  const result = getResult(session, questions.length)
  const { phase } = session
  const { correct, total } = result

  useEffect(() => {
    if (phase === 'finished') progressStore.finishQuiz(quizId, { correct, total })
    else if (session.answers.length > 0) progressStore.saveSession(quizId, session)
  }, [quizId, session, phase, correct, total])

  const restart = useCallback(() => {
    setResumedAt(null)
    dispatch({ type: 'restart', session: createSession(questions) })
  }, [questions])

  return { session, dispatch, restart, result, resumedAt }
}
