import { MoleculeViewer } from '@/components/molecule/MoleculeViewer'
import { ButtonLink } from '@/components/ui/Button'
import { paths } from '@/lib/paths'

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-sky">
      <div className="shell grid items-center gap-10 py-12 md:grid-cols-[1.1fr_1fr] md:py-16 lg:gap-16 lg:py-20">
        <div>
          <h1 className="text-[2.7rem] leading-[1.05] font-extrabold tracking-tight sm:text-6xl lg:text-[4.4rem]">
            Chemia, którą naprawdę zrozumiesz.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate sm:text-xl">
            Odkrywaj świat chemii, poznawaj najważniejsze zagadnienia i sprawdzaj swoją wiedzę. MolecuLab pomoże Ci
            przygotować się do lekcji, sprawdzianów i matury.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={paths.topics} className="px-7">
              Rozpocznij naukę
            </ButtonLink>
            <ButtonLink to={paths.quizzes} variant="secondary" className="px-7">
              Sprawdź quizy
            </ButtonLink>
          </div>
        </div>
        <MoleculeViewer />
      </div>
    </section>
  )
}
