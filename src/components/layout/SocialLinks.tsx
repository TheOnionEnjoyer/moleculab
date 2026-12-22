import type { ReactNode } from 'react'

const socials: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/molecu_lab?knvt=MTE1cHVkNnp3MnAxcA==',
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </g>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@moleculab.zzt?is_from_webapp=1&sender_device=pc',
    icon: (
      <path
        fill="currentColor"
        d="M16.6 2h-3.4v13.4a2.8 2.8 0 1 1-2.8-2.8c.3 0 .5 0 .8.1V9.200a6.3 6.3 0 1 0 5.4 6.200V8.700a7.7 7.7 0 0 0 4.4 1.400V6.700a4.4 4.4 0 0 1-4.4-4.700Z"
      />
    ),
  },
]

export function SocialLinks() {
  return (
    <ul className="flex gap-2">
      {socials.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`MolecuLab na ${label === 'TikTok' ? 'TikToku' : 'Instagramie'} (otwiera się w nowej karcie)`}
            className="grid size-11 place-items-center rounded-control bg-sky text-brand transition duration-200 hover:-translate-y-0.5 hover:bg-brand hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              {icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
