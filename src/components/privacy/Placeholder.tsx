/** Wyraźnie oznaczone miejsce na dane, które musi uzupełnić właściciel strony. */
export function Placeholder({ children }: { children: string }) {
  return (
    <mark className="rounded border border-dashed border-error bg-error-soft px-1.5 py-0.5 font-medium text-error-ink">
      [DO UZUPEŁNIENIA: {children}]
    </mark>
  )
}
