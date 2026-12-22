import { describe, expect, it } from 'vitest'
import { questionsByQuiz } from '@/data/questions'
import { quizzes } from '@/data/quizzes'
import { topics } from '@/data/topics'
import { pluralQuestions, pluralTopics } from './plural'
import { createQuizReducer, createSession, getResult, isSessionValid } from './quiz'
import { indexQuizzes, indexTopics, normalize, search } from './search'

describe('wyszukiwarka', () => {
  const index = indexTopics(topics)
  const slugs = (query: string) => search(index, query).map((t) => t.slug)

  it('ignoruje wielkość liter i polskie znaki', () => {
    expect(normalize('Wiązania ŁĄCZĄCE')).toBe('wiazania laczace')
    expect(slugs('wiazania')).toEqual(slugs('WIĄZANIA'))
    expect(slugs('wiązania chemiczne')[0]).toBe('wiazania-chemiczne')
  })

  it('stawia trafienia w tytule na początku', () => {
    expect(slugs('kwasy')[0]).toBe('kwasy')
    expect(slugs('kwasy')).toContain('kwasy-karboksylowe')
    expect(slugs('sole')[0]).toBe('sole')
  })

  it('radzi sobie z odmianą, synonimami i wzorami', () => {
    expect(slugs('kwasów')).toContain('kwasy')
    expect(slugs('plastik')).toEqual(['polimery'])
    expect(slugs('redoks')).toContain('reakcje-utleniania-i-redukcji')
    expect(slugs('H2SO4')).toContain('kwasy')
  })

  it('zwraca wszystko dla pustego zapytania i nic dla bezsensownego', () => {
    expect(slugs('  ')).toHaveLength(topics.length)
    expect(slugs('xyzxyz')).toEqual([])
  })

  it('znajduje quiz po nazwie powiązanego tematu', () => {
    expect(search(indexQuizzes(quizzes, topics), 'izotopy')[0]?.id).toBe('budowa-atomu')
  })
})

describe('silnik quizu', () => {
  const questions = questionsByQuiz['budowa-atomu'] ?? []
  const reducer = createQuizReducer(questions)

  it('liczy punkty i kończy po ostatnim pytaniu', () => {
    let session = createSession(questions)
    questions.forEach((question, i) => {
      const option = i < 2 ? (question.distractors[0] ?? '') : question.correct
      session = reducer(session, { type: 'select', option })
      session = reducer(session, { type: 'check' })
      session = reducer(session, { type: 'next' })
    })
    expect(session.phase).toBe('finished')
    expect(getResult(session, questions.length)).toEqual({ correct: 4, incorrect: 2, total: 6, percent: 67 })
  })

  it('nie pozwala sprawdzić odpowiedzi dwa razy, zmienić jej po sprawdzeniu ani pominąć pytania', () => {
    const start = createSession(questions)
    expect(reducer(start, { type: 'check' })).toBe(start)
    expect(reducer(start, { type: 'next' })).toBe(start)
    const selected = reducer(start, { type: 'select', option: questions[0]?.correct ?? '' })
    const checked = reducer(selected, { type: 'check' })
    expect(reducer(checked, { type: 'check' })).toBe(checked)
    expect(reducer(checked, { type: 'select', option: 'inna' })).toBe(checked)
    expect(checked.answers).toHaveLength(1)
  })

  it('odrzuca zapisane podejście, które nie pasuje do pytań', () => {
    const session = createSession(questions)
    expect(isSessionValid(session, questions)).toBe(true)
    expect(isSessionValid(session, questionsByQuiz['sole'] ?? [])).toBe(false)
  })
})

describe('odmiana liczebników', () => {
  it('stosuje polskie formy', () => {
    expect([1, 2, 5, 12, 22, 25].map(pluralTopics)).toEqual(['1 temat', '2 tematy', '5 tematów', '12 tematów', '22 tematy', '25 tematów'])
    expect(pluralQuestions(7)).toBe('7 pytań')
  })
})
