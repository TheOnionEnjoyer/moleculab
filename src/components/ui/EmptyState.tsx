import type { ReactNode } from 'react'

export function EmptyState({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-lg py-14 text-center">
      <svg viewBox="0 0 120 60" className="mx-auto mb-5 w-28" aria-hidden="true">
        <path d="M34 30H50M70 30H86" className="stroke-bond" strokeWidth="4" strokeDasharray="3 7" strokeLinecap="round" />
        <circle cx="22" cy="30" r="14" className="fill-brand" />
        <circle cx="60" cy="30" r="11" className="fill-white stroke-bond" strokeWidth="2.5" strokeDasharray="4 5" />
        <circle cx="98" cy="30" r="14" className="fill-brand" />
      </svg>
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-2 text-slate">{text}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  )
}
