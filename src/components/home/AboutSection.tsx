import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Chem } from '@/components/Chem'
import { Reveal } from '@/components/ui/Reveal'
import { paths } from '@/lib/paths'

export function AboutSection() {
  return (
    <section className="shell grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-28">
      <Reveal>
        <h2 className="text-4xl font-extrabold tracking-tight">Czym jest MolecuLab?</h2>
        <p className="mt-6 text-lg">
          MolecuLab to miejsce stworzone z myślą o uczniach liceów i techników. Chcemy sprawić, aby nauka chemii była
          bardziej przystępna, uporządkowana i angażująca.
        </p>
        <p className="mt-4 text-lg text-slate">
          Znajdziesz tutaj opracowane zagadnienia, przykładowe zadania oraz interaktywne quizy, dzięki którym możesz
          sprawdzić, ile już wiesz.
        </p>
      </Reveal>

      <Reveal delay={120}>
        <figure className="rounded-panel border border-line bg-mist p-6 sm:p-8">
          <figcaption className="font-medium text-slate">Fragment tematu „Mol i masa molowa”</figcaption>
          <p className="mt-5 font-display text-4xl font-bold text-brand">
            <Chem>{'n = \\frac{m}{M}'}</Chem>
          </p>
          <p className="mt-5 text-lg font-semibold">Ile moli zawiera 9 g wody?</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 marker:font-bold marker:text-atom">
            <li className="pl-1">Masa molowa wody: 18 g/mol.</li>
            <li className="pl-1">Dzielimy masę przez masę molową: 9 : 18.</li>
          </ol>
          <p className="mt-3">
            <span className="font-semibold text-brand">Odpowiedź:</span> 0,5 mola
          </p>
          <Link
            to={paths.topic('mol-i-masa-molowa')}
            className="group mt-6 inline-flex items-center gap-1.5 py-1 font-semibold text-brand hover:text-navy"
          >
            Zobacz cały temat
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </figure>
      </Reveal>
    </section>
  )
}
