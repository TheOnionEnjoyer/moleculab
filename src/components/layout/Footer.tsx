import { Link } from 'react-router'
import { paths } from '@/lib/paths'
import { Logo } from './Logo'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="shell flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-2.5 text-[0.95rem] text-slate">Zagadnienia i quizy z chemii dla liceum i technikum.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label="Stopka">
            <ul className="flex flex-wrap gap-x-6 font-medium text-brand">
              <li>
                <Link to={paths.about} className="inline-block py-2.5 underline-offset-4 hover:underline">
                  O nas
                </Link>
              </li>
              <li>
                <Link to={paths.privacy} className="inline-block py-2.5 underline-offset-4 hover:underline">
                  Polityka prywatności
                </Link>
              </li>
            </ul>
          </nav>
          <SocialLinks />
        </div>
      </div>
      <p className="shell pb-7 text-sm text-slate">© 2026 MolecuLab. Wszelkie prawa zastrzeżone.</p>
    </footer>
  )
}
