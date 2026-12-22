import type { ReactNode } from 'react'

export function PageHeader({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <header className="bg-sky">
      <div className="shell py-12 sm:py-16">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate">{lead}</p>
        {children}
      </div>
    </header>
  )
}
