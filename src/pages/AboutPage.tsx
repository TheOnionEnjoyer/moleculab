import mark from '@/assets/moleculab-mark.svg'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { quizzes } from '@/data/quizzes'
import { topics } from '@/data/topics'
import { usePageMeta } from '@/hooks/usePageMeta'
import { paths } from '@/lib/paths'
import { pluralQuizzes, pluralTopics } from '@/lib/plural'

const offer = [
  { title: pluralTopics(topics.length), text: 'Wyjaśnienia, definicje, wzory i zadania rozwiązane krok po kroku.' },
  { title: pluralQuizzes(quizzes.length), text: 'Natychmiastowa informacja zwrotna i uzasadnienie każdej odpowiedzi.' },
  { title: 'Szybka wyszukiwarka', text: 'Znajduje tematy także po synonimach i wzorach, np. „redoks” albo „H2SO4”.' },
  { title: 'Postępy bez konta', text: 'Wyniki i przerobione tematy zapisują się tylko w Twojej przeglądarce.' },
]

const approach = [
  { title: 'Najpierw sens, potem wzór', text: 'Zaczynamy od tego, co się dzieje z atomami i elektronami. Wzór jest skrótem tej historii, a nie jej początkiem.' },
  { title: 'Małe porcje', text: 'Każdy temat ma ten sam układ: wyjaśnienie, definicje, przykłady i krótkie podsumowanie. Łatwo wrócić do konkretnego miejsca.' },
  { title: 'Błąd to informacja', text: 'Po złej odpowiedzi w quizie dostajesz wyjaśnienie, a na końcu listę pytań do powtórki.' },
  { title: 'Uczciwie o uproszczeniach', text: 'Szkolne modele bywają przybliżeniem. Gdy tak jest, zaznaczamy to w tekście.' },
]

export default function AboutPage() {
  usePageMeta('O nas', 'Po co powstał MolecuLab, dla kogo jest i jak pomaga uczniom liceum i technikum zrozumieć chemię.')

  return (
    <>
      <header className="overflow-hidden bg-sky">
        <div className="shell grid items-center gap-10 py-14 md:grid-cols-[1.5fr_1fr] md:py-20">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">O nas</h1>
            <p className="mt-6 font-display text-2xl leading-snug font-bold text-brand sm:text-[1.75rem]">
              MolecuLab powstał z myślą o uczniach, którzy chcą lepiej zrozumieć chemię.
            </p>
            <p className="mt-5 max-w-2xl text-lg">
              Wiemy, że niektóre zagadnienia potrafią być skomplikowane, dlatego chcemy przedstawić je w bardziej
              przystępny i uporządkowany sposób.
            </p>
          </div>
          <img src={mark} alt="" width={520} height={500} className="mx-auto w-44 motion-safe:animate-drift md:w-72" />
        </div>
      </header>

      <div className="shell space-y-20 py-20 lg:space-y-28 lg:py-24">
        <Reveal>
          <section aria-labelledby="misja" className="grid gap-x-16 gap-y-12 md:grid-cols-2">
            <div>
              <h2 id="misja" className="text-3xl font-extrabold">
                Nasza misja
              </h2>
              <p className="mt-4 text-lg">
                Naszym celem jest stworzenie miejsca, w którym nauka nie ogranicza się do zapamiętywania definicji, ale
                pozwala naprawdę zrozumieć, jak działa otaczający nas świat.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold">Dla kogo?</h2>
              <p className="mt-4 text-lg">
                Dla uczniów klas 1–4 liceum i 1–5 technikum. Przyda się przed lekcją, kartkówką i maturą, a także wtedy,
                gdy chcesz po prostu nadrobić zaległości.
              </p>
              <p className="mt-3 text-slate">
                Materiały pomagają w nauce i powtórkach. Nie zastępują podręcznika ani nie obejmują całej podstawy
                programowej.
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="oferta" className="rounded-panel bg-navy p-7 text-white sm:p-12">
            <h2 id="oferta" className="text-3xl font-extrabold text-white">
              Co tu znajdziesz?
            </h2>
            <dl className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2">
              {offer.map(({ title, text }) => (
                <div key={title}>
                  <dt className="font-display text-xl font-bold text-bond">{title}</dt>
                  <dd className="mt-1 text-sky">{text}</dd>
                </div>
              ))}
            </dl>
          </section>
        </Reveal>

        <section aria-labelledby="podejscie" className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 id="podejscie" className="text-3xl font-extrabold">
            Jak ułatwiamy zrozumienie chemii?
          </h2>
          <div>
            {approach.map(({ title, text }, i) => (
              <Reveal key={title} className="relative pb-9 pl-10 last:pb-0">
                {i < approach.length - 1 && <span aria-hidden="true" className="absolute top-3 -bottom-3 left-2.5 w-1 bg-bond" />}
                <span aria-hidden="true" className="absolute top-1 left-0 size-6 rounded-full border-4 border-white bg-brand" />
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-1.5 text-slate">{text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="flex flex-col items-start gap-5 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-2xl font-bold">Od czego zaczniesz?</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink to={paths.topics}>Przejdź do tematów</ButtonLink>
            <ButtonLink to={paths.quizzes} variant="secondary">
              Sprawdź quizy
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  )
}
