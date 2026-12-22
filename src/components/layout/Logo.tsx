import { Link } from 'react-router'
import mark from '@/assets/moleculab-mark.svg'
import { paths } from '@/lib/paths'

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to={paths.home} onClick={onClick} aria-label="MolecuLab – strona główna" className="inline-flex items-center gap-2.5">
      <img src={mark} alt="" width={42} height={40} className="h-10 w-auto" />
      <span className="font-display text-[1.45rem] leading-none font-extrabold tracking-tight text-navy">
        Molecu<span className="text-atom">Lab</span>
      </span>
    </Link>
  )
}
