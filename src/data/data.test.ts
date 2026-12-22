import { describe, expect, it } from 'vitest'
import { type ChemNode, parseChem, parseRich } from '@/lib/chem'
import { categories } from './categories'
import klasa1 from './content/klasa1'
import klasa2 from './content/klasa2'
import klasa3 from './content/klasa3'
import klasa4 from './content/klasa4'
import { questionsByQuiz } from './questions'
import { getQuiz, quizzes } from './quizzes'
import { getTopic, topics } from './topics'

const contentByClass = { 1: klasa1, 2: klasa2, 3: klasa3, 4: klasa4 }

/** Zbiera wszystkie teksty z zagnieżdżonych danych. */
function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(collectStrings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(collectStrings)
  return []
}

/** Wzory z pól `expr`/`formula` oraz fragmenty $…$ z tekstów. */
function collectFormulas(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(collectFormulas)
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, v]) =>
      typeof v === 'string' && (key === 'expr' || key === 'formula') ? [v] : collectFormulas(v),
    )
  }
  if (typeof value === 'string') return parseRich(value).flatMap((part) => (part.type === 'chem' ? [part.value] : []))
  return []
}

const allData = [contentByClass, questionsByQuiz]
const formulas = [...new Set(collectFormulas(allData))]

type Tally = Record<string, number>
const add = (target: Tally, source: Tally, times: number) => {
  for (const [key, n] of Object.entries(source)) target[key] = (target[key] ?? 0) + n * times
}

/** Liczy atomy i ładunek (klucz „ładunek”) jednego wzoru, np. „Fe2(SO4)3” albo „SO4^{2-}”. */
function countFormula(src: string): Tally {
  let i = 0
  const readNumber = () => {
    const match = /^\d+/.exec(src.slice(i))
    if (!match) return 1
    i += match[0].length
    return Number(match[0])
  }
  const group = (close: string): Tally => {
    const tally: Tally = {}
    while (i < src.length && src[i] !== close) {
      const char = src.charAt(i)
      if (char === '(' || char === '[') {
        i++
        const inner = group(char === '(' ? ')' : ']')
        i++
        add(tally, inner, readNumber())
      } else if (char === '·') {
        i++
        const times = readNumber()
        add(tally, group(close), times)
      } else if (src.startsWith('^{', i)) {
        const end = src.indexOf('}', i)
        const charge = /^(\d*)([+-])$/.exec(src.slice(i + 2, end))
        if (!charge) throw new Error(`Nieznany ładunek we wzorze ${src}`)
        add(tally, { ładunek: Number(charge[1] || 1) * (charge[2] === '+' ? 1 : -1) }, 1)
        i = end + 1
      } else if (char === 'e' && src.startsWith('e^{-}', i)) {
        i++
      } else {
        const element = /^[A-Z][a-z]?/.exec(src.slice(i))?.[0]
        if (!element) throw new Error(`Nieznany symbol „${char}” we wzorze ${src}`)
        i += element.length
        add(tally, { [element]: readNumber() }, 1)
      }
    }
    return tally
  }
  return group('')
}

function countSide(side: string): Tally {
  const total: Tally = { ładunek: 0 }
  for (const term of side.split(' + ')) {
    const [, coefficient, formula] = /^(?:(\d+) )?(.+)$/.exec(term.trim()) ?? []
    if (!formula) throw new Error(`Pusty składnik: ${side}`)
    add(total, countFormula(formula.replace(/[–=≡↑↓\s]/g, '')), Number(coefficient ?? 1))
  }
  return total
}

describe('zapis chemiczny', () => {
  it('każdy wzór da się przetworzyć', () => {
    for (const formula of formulas) expect(() => parseChem(formula), formula).not.toThrow()
  })

  it('w tekstach nie ma niedomkniętych znaczników', () => {
    for (const text of collectStrings(allData)) {
      expect((text.match(/\$/g) ?? []).length % 2, text).toBe(0)
      expect((text.match(/\*\*/g) ?? []).length % 2, text).toBe(0)
    }
  })

  it('rozpoznaje indeksy, ładunki i współczynniki', () => {
    const flat = (nodes: ChemNode[]): string =>
      nodes.map((n) => (n.type === 'text' ? n.value : 'children' in n ? `<${n.type}:${flat(n.children)}>` : `<${n.type}>`)).join('')
    expect(flat(parseChem('2 Al2(SO4)3'))).toBe('2\u00a0Al<sub:2>(SO<sub:4>)<sub:3>')
    expect(flat(parseChem('SO4^{2-}'))).toBe('SO<sub:4><sup:2−>')
    expect(flat(parseChem('6,02 · 10^{23}'))).toBe('6,02 · 10<sup:23>')
  })
})

describe('równania reakcji', () => {
  // Pomijamy równania z luką do uzupełnienia, ogólne (n, a A + b B) i zawierające symbol liczby merów.
  const equations = formulas.filter((f) => /->|<=>/.test(f) && !/…|\bn |_\{n\}|a A/.test(f))

  it('jest co sprawdzać', () => expect(equations.length).toBeGreaterThan(100))

  // Odpowiedzi błędne z założenia bywają niemożliwe chemicznie, ale zapis nadal musi się bilansować.
  it.each(equations)('bilansuje się: %s', (equation) => {
    const [left, right] = equation.split(/\s*(?:->(?:\[(?:[^[\]]|\[[^\]]*\])*\])?|<=>)\s*/)
    expect(countSide(left ?? '')).toEqual(countSide(right ?? ''))
  })
})

describe('spójność tematów', () => {
  it('każdy temat ma treść, a treść ma swój temat', () => {
    for (const topic of topics) expect(contentByClass[topic.classLevel][topic.slug], topic.slug).toBeDefined()
    const contentCount = Object.values(contentByClass).reduce((n, c) => n + Object.keys(c).length, 0)
    expect(contentCount).toBe(topics.length)
  })

  it('identyfikatory są unikalne, a odwołania prawidłowe', () => {
    expect(new Set(topics.map((t) => t.slug)).size).toBe(topics.length)
    for (const topic of topics) {
      expect(getQuiz(topic.quizId), topic.slug).toBeDefined()
      expect(categories.some((c) => c.id === topic.category)).toBe(true)
    }
  })
})

describe('spójność quizów', () => {
  it('liczba pytań w metadanych jest prawdziwa i wynosi co najmniej 5', () => {
    for (const quiz of quizzes) {
      expect(questionsByQuiz[quiz.id]?.length, quiz.id).toBe(quiz.questionCount)
      expect(quiz.questionCount).toBeGreaterThanOrEqual(5)
    }
    expect(Object.keys(questionsByQuiz)).toHaveLength(quizzes.length)
  })

  it('odpowiedzi w pytaniu się nie powtarzają', () => {
    for (const question of Object.values(questionsByQuiz).flat()) {
      expect(new Set([question.correct, ...question.distractors]).size, question.id).toBe(question.distractors.length + 1)
      expect(question.distractors.length, question.id).toBe(3)
    }
  })

  it('ścieżka „następny quiz” przechodzi przez wszystkie quizy', () => {
    const visited = new Set<string>()
    let id = quizzes[0]?.id
    while (id && !visited.has(id)) {
      visited.add(id)
      id = getQuiz(id)?.nextQuiz
    }
    expect(visited.size).toBe(quizzes.length)
    for (const quiz of quizzes) expect(getTopic(quiz.nextTopic), quiz.id).toBeDefined()
  })
})
