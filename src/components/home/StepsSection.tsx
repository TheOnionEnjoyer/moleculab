import { BookOpen, CircleCheck, Search } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'

const steps = [
  { icon: Search, title: 'Wybierz temat', text: 'Znajdź zagadnienie, którego chcesz się nauczyć.' },
  { icon: BookOpen, title: 'Poznaj materiał', text: 'Przeczytaj przystępne wyjaśnienia i najważniejsze informacje.' },
  { icon: CircleCheck, title: 'Sprawdź swoją wiedzę', text: 'Rozwiąż quiz i zobacz swój wynik.' },
]

/** Trzy kroki połączone „wiązaniami”: poziomo na dużych ekranach, pionowo na telefonie. */
export function StepsSection() {
  return (
    <section className="border-y border-line bg-mist">
      <div className="shell py-20">
        <h2 className="text-4xl font-extrabold tracking-tight">Jak to działa?</h2>
        <ol className="mt-12 grid md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="group relative pb-10 last:pb-0 md:pb-0">
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-8 bottom-0 left-[1.8rem] w-2 bg-bond md:top-[1.8rem] md:right-0 md:bottom-auto md:left-8 md:h-2 md:w-auto"
                />
              )}
              <Reveal delay={i * 120} className="relative flex gap-5 md:block md:pr-10">
                <span className="grid size-16 shrink-0 place-items-center rounded-full border-4 border-mist bg-brand text-white transition duration-300 group-hover:bg-navy">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <div className="pt-1 md:pt-6">
                  <h3 className="text-2xl font-bold">{title}</h3>
                  <p className="mt-1.5 max-w-xs text-slate">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
