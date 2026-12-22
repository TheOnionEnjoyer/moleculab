import { describe, expect, it } from 'vitest'
import { pageviewUrl } from './analytics'

const view = { path: '/tematy/sole', title: 'Sole – MolecuLab', referrer: '', screenWidth: 390 }
const params = (referrer: string) => new URL(pageviewUrl({ ...view, referrer })).searchParams

describe('statystyki odwiedzin', () => {
  it('wysyła tylko ścieżkę, tytuł, szerokość ekranu i losowy znacznik', () => {
    expect([...params('').keys()]).toEqual(['p', 't', 's', 'rnd'])
    expect(params('').get('p')).toBe('/tematy/sole')
  })

  it('zapisuje zewnętrzne źródło wejścia, ale pomija własną domenę', () => {
    expect(params('https://www.instagram.com/').get('r')).toBe('https://www.instagram.com/')
    expect(params('http://moleculab.pl/?szukaj=kwasy').has('r')).toBe(false)
    expect(params('https://www.moleculab.pl/').has('r')).toBe(false)
  })
})
