import { useState } from 'react'
import { useLocation, useSearchParams } from 'react-router'

/** Oznacza zmiany adresu wywołane pisaniem w polu wyszukiwania. */
const TYPING = { typing: true }

/**
 * Tekst wyszukiwania i filtry zapisane w adresie, dzięki czemu działa przycisk „Wstecz”
 * i można udostępnić link. Pole ma też stan lokalny, żeby kursor nie przeskakiwał.
 */
export function useUrlQuery() {
  const [params, setParams] = useSearchParams()
  const { state } = useLocation()
  const urlQuery = params.get('q') ?? ''
  const [query, setLocalQuery] = useState(urlQuery)
  const [seenUrlQuery, setSeenUrlQuery] = useState(urlQuery)

  if (urlQuery !== seenUrlQuery) {
    setSeenUrlQuery(urlQuery)
    const causedByTyping = (state as Partial<typeof TYPING> | null)?.typing === true
    if (!causedByTyping) setLocalQuery(urlQuery)
  }

  const write = (key: string, value: string | null) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true, state: key === 'q' ? TYPING : null },
    )

  return {
    query,
    setQuery(value: string) {
      setLocalQuery(value)
      write('q', value)
    },
    getFilter: (key: string) => params.get(key),
    setFilter: (key: string, value: string | null) => write(key, value),
    clearAll() {
      setLocalQuery('')
      setParams({}, { replace: true, preventScrollReset: true })
    },
  }
}
