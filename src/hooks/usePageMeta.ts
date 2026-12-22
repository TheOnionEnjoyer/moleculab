import { useEffect } from 'react'

const SITE_NAME = 'MolecuLab'

function setMeta(selector: string, content: string) {
  document.head.querySelector(selector)?.setAttribute('content', content)
}

/** Ustawia tytuł i opis strony (również dla Open Graph). */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const fullTitle = `${title} – ${SITE_NAME}`
    document.title = fullTitle
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', fullTitle)
    setMeta('meta[property="og:description"]', description)
  }, [title, description])
}
