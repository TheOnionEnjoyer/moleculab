const ENDPOINT = 'https://moleculab.goatcounter.com/count'
const SITE_HOST = 'moleculab.pl'

interface Pageview {
  path: string
  title: string
  referrer: string
  screenWidth: number
}

/** Adres zapytania do GoatCounter. Celowo bez parametrów strony, czyli także bez haseł z wyszukiwarki. */
export function pageviewUrl({ path, title, referrer, screenWidth }: Pageview) {
  const params = new URLSearchParams({ p: path, t: title, s: String(screenWidth) })
  const isOwnReferrer = URL.canParse(referrer) && new URL(referrer).hostname.replace(/^www\./, '') === SITE_HOST
  if (referrer && !isOwnReferrer) params.set('r', referrer)
  params.set('rnd', Math.random().toString(36).slice(2, 7))
  return `${ENDPOINT}?${params}`
}

let isFirstView = true

/** Zlicza wejście na podstronę. Działa tylko na opublikowanej stronie, nie lokalnie. */
export function countPageview(path: string) {
  if (location.protocol !== 'https:' || location.hostname !== SITE_HOST || navigator.webdriver) return
  const referrer = isFirstView ? document.referrer : ''
  isFirstView = false
  navigator.sendBeacon(pageviewUrl({ path, title: document.title, referrer, screenWidth: screen.width }))
}
