import mark from '@/assets/moleculab-mark.svg'
import { ButtonLink } from '@/components/ui/Button'
import { paths } from '@/lib/paths'

export function FinalCta() {
  return (
    <section className="shell py-20 lg:py-28">
      <div className="relative overflow-hidden rounded-panel bg-sky px-6 py-14 sm:px-12 sm:py-20">
        <img
          src={mark}
          alt=""
          width={520}
          height={500}
          loading="lazy"
          className="absolute -right-24 -bottom-32 hidden w-[27rem] motion-safe:animate-drift md:block"
        />
        <div className="relative max-w-lg">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Zacznij odkrywać chemię już dziś.</h2>
          <p className="mt-4 text-lg text-slate">Bez zakładania konta. Wybierz temat i ucz się w swoim tempie.</p>
          <ButtonLink to={paths.topics} className="mt-8 px-7">
            Przejdź do tematów
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
