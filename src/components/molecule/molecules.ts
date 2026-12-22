import type { AtomTone } from './Atom'

interface MoleculeAtom {
  x: number
  y: number
  r: number
  label: string
  tone?: AtomTone
}

export interface Molecule {
  id: string
  name: string
  formula: string
  shape: string
  angle: string
  fact: string
  atoms: readonly MoleculeAtom[]
  /** Pary indeksów atomów i krotność wiązania. */
  bonds: readonly (readonly [from: number, to: number, order?: 1 | 2])[]
}

const hydrogen = (x: number, y: number, r = 34): MoleculeAtom => ({ x, y, r, label: 'H', tone: 'atom' })

/** Uproszczone rzuty na płaszczyznę. Atom centralny jest ostatni, żeby rysował się na wierzchu. */
export const molecules: readonly Molecule[] = [
  {
    id: 'woda',
    name: 'Woda',
    formula: 'H2O',
    shape: 'kątowy',
    angle: '104,5°',
    fact: 'Dzięki zgiętemu kształtowi cząsteczka jest dipolem i świetnie rozpuszcza sole.',
    atoms: [hydrogen(100, 262, 40), hydrogen(320, 262, 40), { x: 210, y: 174, r: 66, label: 'O' }],
    bonds: [
      [0, 2],
      [1, 2],
    ],
  },
  {
    id: 'dwutlenek-wegla',
    name: 'Dwutlenek węgla',
    formula: 'CO2',
    shape: 'liniowy',
    angle: '180°',
    fact: 'Wiązania są spolaryzowane, ale cała cząsteczka nie jest dipolem.',
    atoms: [
      { x: 72, y: 180, r: 54, label: 'O' },
      { x: 348, y: 180, r: 54, label: 'O' },
      { x: 210, y: 180, r: 58, label: 'C', tone: 'navy' },
    ],
    bonds: [
      [0, 2, 2],
      [1, 2, 2],
    ],
  },
  {
    id: 'amoniak',
    name: 'Amoniak',
    formula: 'NH3',
    shape: 'piramida trygonalna',
    angle: 'ok. 107°',
    fact: 'Wolna para elektronowa azotu pozwala mu przyłączyć proton, dlatego amoniak jest zasadą.',
    atoms: [hydrogen(92, 214), hydrogen(328, 214), hydrogen(222, 292, 40), { x: 210, y: 146, r: 62, label: 'N' }],
    bonds: [
      [0, 3],
      [1, 3],
      [2, 3],
    ],
  },
  {
    id: 'metan',
    name: 'Metan',
    formula: 'CH4',
    shape: 'tetraedr',
    angle: '109,5°',
    fact: 'Najprostszy węglowodór i główny składnik gazu ziemnego.',
    atoms: [
      hydrogen(210, 48),
      hydrogen(90, 232),
      hydrogen(336, 218),
      hydrogen(236, 306, 40),
      { x: 210, y: 178, r: 60, label: 'C', tone: 'navy' },
    ],
    bonds: [
      [0, 4],
      [1, 4],
      [2, 4],
      [3, 4],
    ],
  },
]
