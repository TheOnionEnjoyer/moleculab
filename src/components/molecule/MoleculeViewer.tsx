import { useState } from 'react'
import { Chem } from '@/components/Chem'
import { Atom } from './Atom'
import { Bond } from './Bond'
import { molecules } from './molecules'

/** Interaktywna ilustracja: kształty czterech dobrze znanych cząsteczek. */
export function MoleculeViewer() {
  const [index, setIndex] = useState(0)
  const molecule = molecules[index]
  if (!molecule) return null

  return (
    <div>
      <div className="mx-auto max-w-md motion-safe:animate-drift">
        <svg
          key={molecule.id}
          viewBox="0 0 420 360"
          role="img"
          aria-label={`Model cząsteczki: ${molecule.name.toLowerCase()}, kształt: ${molecule.shape}`}
          className="w-full origin-center animate-molecule"
        >
          {molecule.bonds.map(([from, to, order]) => {
            const a = molecule.atoms[from]
            const b = molecule.atoms[to]
            return a && b && <Bond key={`${from}-${to}`} from={a} to={b} order={order} width={13} />
          })}
          {molecule.atoms.map((atom, i) => (
            <Atom key={i} {...atom} />
          ))}
        </svg>
      </div>

      <div className="mx-auto mt-2 max-w-md">
        <div role="group" aria-label="Wybierz cząsteczkę" className="grid grid-cols-4 gap-2">
          {molecules.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={i === index}
              aria-label={item.name}
              onClick={() => setIndex(i)}
              className={`min-h-11 rounded-control font-display text-lg font-bold transition active:scale-[0.97] ${
                i === index ? 'bg-brand text-white' : 'bg-white/70 text-brand hover:bg-white'
              }`}
            >
              <Chem>{item.formula}</Chem>
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-4 min-h-24">
          <p className="font-semibold">
            {molecule.name}: kształt {molecule.shape}, kąt {molecule.angle}
          </p>
          <p className="mt-1 text-slate">{molecule.fact}</p>
        </div>
      </div>
    </div>
  )
}
