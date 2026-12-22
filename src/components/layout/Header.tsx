import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'
import { ButtonLink } from '@/components/ui/Button'
import { mainNavigation, paths } from '@/lib/paths'
import { Logo } from './Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Logo onClick={close} />

        <nav aria-label="Główna nawigacja" className="hidden items-center gap-1 md:flex">
          {mainNavigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === paths.home}
              className={({ isActive }) =>
                `relative rounded-lg px-3.5 py-2.5 font-medium transition after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:rounded-full after:bg-brand after:transition-transform after:duration-300 ${
                  isActive ? 'text-brand after:scale-x-100' : 'text-slate after:scale-x-0 hover:text-navy'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <ButtonLink to={paths.topics} className="ml-4 min-h-11">
            Rozpocznij naukę
          </ButtonLink>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobilne"
          aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
          onClick={() => setOpen(!open)}
          className="-mr-2 grid size-12 place-items-center rounded-control text-brand transition hover:bg-sky md:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div
        id="menu-mobilne"
        inert={!open}
        className={`absolute inset-x-0 top-full grid overflow-hidden bg-white transition-[grid-template-rows,box-shadow] duration-300 ease-out-soft md:hidden ${
          open ? 'grid-rows-[1fr] border-b border-line shadow-lift' : 'grid-rows-[0fr]'
        }`}
      >
        <nav aria-label="Menu mobilne" className={`min-h-0 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}>
          <ul className="shell pt-2 pb-6">
            {mainNavigation.map((item) => (
              <li key={item.to} className="border-b border-line">
                <NavLink
                  to={item.to}
                  end={item.to === paths.home}
                  onClick={close}
                  className={({ isActive }) =>
                    `flex min-h-14 items-center font-display text-xl font-bold ${isActive ? 'text-atom' : 'text-navy'}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-5">
              <ButtonLink to={paths.topics} onClick={close} className="w-full">
                Rozpocznij naukę
              </ButtonLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
