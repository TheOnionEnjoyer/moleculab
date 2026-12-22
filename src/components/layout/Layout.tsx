import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router'
import { countPageview } from '@/lib/analytics'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname } = useLocation()
  const isLoading = useNavigation().state === 'loading'
  const mainRef = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  // Po zmianie podstrony przenosimy fokus do treści, aby czytniki ekranu zaczęły od początku.
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  useEffect(() => countPageview(pathname), [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#tresc"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-control bg-navy px-4 py-3 font-semibold text-white transition focus:translate-y-0"
      >
        Przejdź do treści
      </a>
      <div aria-hidden="true" className={`fixed inset-x-0 top-0 z-50 h-1 overflow-hidden transition-opacity delay-150 ${isLoading ? 'opacity-100' : 'opacity-0'}`}>
        {isLoading && <div className="h-full w-1/3 animate-loading rounded-full bg-brand" />}
      </div>
      <Header />
      <main id="tresc" ref={mainRef} tabIndex={-1} className="flex-1">
        <div key={pathname} className="animate-page">
          <Outlet />
        </div>
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
