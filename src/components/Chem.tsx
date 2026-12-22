import type { ReactNode } from 'react'
import { type ChemNode, parseChem, parseRich } from '@/lib/chem'

function renderNodes(nodes: ChemNode[]): ReactNode {
  return nodes.map((node, i) => {
    switch (node.type) {
      case 'text':
        return node.value
      case 'sub':
        return <sub key={i}>{renderNodes(node.children)}</sub>
      case 'sup':
        return <sup key={i}>{renderNodes(node.children)}</sup>
      case 'stack':
        return (
          <span key={i} className="chem-stack">
            <span>{renderNodes(node.sup)}</span>
            <span>{renderNodes(node.sub)}</span>
          </span>
        )
      case 'frac':
        return (
          <span key={i} className="chem-frac">
            <span>{renderNodes(node.num)}</span>
            <span className="sr-only"> podzielić przez </span>
            <span>{renderNodes(node.den)}</span>
          </span>
        )
      case 'arrow':
        return (
          <span key={i} className="chem-arrow">
            {node.condition && <small>{renderNodes(node.condition)}</small>}
            <span>{node.reversible ? '⇌' : '⟶'}</span>
          </span>
        )
    }
  })
}

/** Pojedynczy wzór lub równanie. */
export function Chem({ children }: { children: string }) {
  return <span className="chem">{renderNodes(parseChem(children))}</span>
}

/** Tekst z osadzonymi wzorami ($…$) i pogrubieniami (**…**). */
export function Rich({ children }: { children: string }) {
  return parseRich(children).map((part, i) => {
    if (part.type === 'chem') return <Chem key={i}>{part.value}</Chem>
    if (part.type === 'bold')
      return (
        <strong key={i} className="font-semibold text-navy">
          {part.value}
        </strong>
      )
    return part.value
  })
}
