import type { Block } from '../types'

export const p = (text: string): Block => ({ type: 'p', text })
export const list = (...items: string[]): Block => ({ type: 'list', items })
export const steps = (...items: string[]): Block => ({ type: 'list', items, ordered: true })
export const note = (title: string, text: string): Block => ({ type: 'note', title, text })

/** Równania; opcjonalny opis podaje się jako drugi element pary. */
export const eq = (...items: (string | [expr: string, note?: string])[]): Block => ({
  type: 'eq',
  items: items.map((item) => (typeof item === 'string' ? { expr: item } : { expr: item[0], note: item[1] })),
})

export const table = (caption: string, head: string[], ...rows: string[][]): Block => ({
  type: 'table',
  caption,
  head,
  rows,
})
