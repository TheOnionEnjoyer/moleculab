/**
 * Lekki parser zapisu chemicznego i matematycznego.
 *
 *   H2SO4            cyfry po literze lub nawiasie → indeks dolny
 *   SO4^{2-}         indeks górny (ładunek, potęga)
 *   K_{a}            jawny indeks dolny
 *   ^{14}_{6}C       liczba masowa nad atomową
 *   \frac{m}{M}      ułamek
 *   \t{tekst}        tekst bez automatycznych indeksów
 *   ->  ->[T]  <=>   strzałki reakcji, opcjonalnie z warunkami
 */
export type ChemNode =
  | { type: 'text'; value: string }
  | { type: 'sub' | 'sup'; children: ChemNode[] }
  | { type: 'stack'; sup: ChemNode[]; sub: ChemNode[] }
  | { type: 'frac'; num: ChemNode[]; den: ChemNode[] }
  | { type: 'arrow'; reversible: boolean; condition?: ChemNode[] }

const NBSP = '\u00a0'
const MINUS = '\u2212'

function readGroup(src: string, open: number, pair: '{}' | '[]' = '{}'): [content: string, end: number] {
  let depth = 0
  for (let i = open; i < src.length; i++) {
    if (src[i] === pair[0]) depth++
    else if (src[i] === pair[1] && --depth === 0) return [src.slice(open + 1, i), i + 1]
  }
  throw new Error(`Niedomknięty nawias w zapisie: ${src}`)
}

export function parseChem(src: string, autoSub = true): ChemNode[] {
  const nodes: ChemNode[] = []
  let buffer = ''
  let i = 0

  const flush = () => {
    if (buffer) nodes.push({ type: 'text', value: buffer.replace(/(\d) (?=\p{L})/gu, `$1${NBSP}`) })
    buffer = ''
  }
  const push = (node: ChemNode) => {
    flush()
    nodes.push(node)
  }

  while (i < src.length) {
    const rest = src.slice(i)
    const char = rest.charAt(0)

    if (rest.startsWith('\\frac{')) {
      const [num, afterNum] = readGroup(src, i + 5)
      const [den, afterDen] = readGroup(src, afterNum)
      push({ type: 'frac', num: parseChem(num, autoSub), den: parseChem(den, autoSub) })
      i = afterDen
    } else if (rest.startsWith('\\t{')) {
      const [text, end] = readGroup(src, i + 2)
      buffer += text
      i = end
    } else if (rest.startsWith('<=>')) {
      push({ type: 'arrow', reversible: true })
      i += 3
    } else if (rest.startsWith('->')) {
      i += 2
      if (src[i] === '[') {
        const [condition, end] = readGroup(src, i, '[]')
        push({ type: 'arrow', reversible: false, condition: parseChem(condition) })
        i = end
      } else {
        push({ type: 'arrow', reversible: false })
      }
    } else if (rest.startsWith('^{')) {
      const [sup, end] = readGroup(src, i + 1)
      if (src.startsWith('_{', end)) {
        const [sub, subEnd] = readGroup(src, end + 1)
        push({ type: 'stack', sup: parseChem(sup, false), sub: parseChem(sub, false) })
        i = subEnd
      } else {
        push({ type: 'sup', children: parseChem(sup.replaceAll('-', MINUS), false) })
        i = end
      }
    } else if (rest.startsWith('_{')) {
      const [sub, end] = readGroup(src, i + 1)
      push({ type: 'sub', children: parseChem(sub, false) })
      i = end
    } else if (autoSub && /\d/.test(char) && /[\p{L})\]]$/u.test(buffer)) {
      const digits = /^\d+/.exec(rest)?.[0] ?? char
      push({ type: 'sub', children: [{ type: 'text', value: digits }] })
      i += digits.length
    } else {
      buffer += char === '-' && (i === 0 || /[\s(]/.test(src.charAt(i - 1))) ? MINUS : char
      i++
    }
  }
  flush()
  return nodes
}

/** Spójniki i przyimki jednoliterowe nie powinny zostawać na końcu wiersza. */
const bindShortWords = (text: string) => text.replace(/(?<=^|[\s(„])([aiouwz]) /gi, `$1${NBSP}`)

export type RichPart = { type: 'plain' | 'bold' | 'chem'; value: string }

/** Dzieli tekst na zwykłe fragmenty, **pogrubienia** i $zapis chemiczny$. */
export function parseRich(src: string): RichPart[] {
  return src
    .split(/(\$[^$]+\$|\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((part) => {
      if (part.startsWith('$')) return { type: 'chem', value: part.slice(1, -1) }
      if (part.startsWith('**')) return { type: 'bold', value: bindShortWords(part.slice(2, -2)) }
      return { type: 'plain', value: bindShortWords(part) }
    })
}
