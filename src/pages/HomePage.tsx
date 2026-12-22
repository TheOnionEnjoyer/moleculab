import { AboutSection } from '@/components/home/AboutSection'
import { CategoriesSection } from '@/components/home/CategoriesSection'
import { FinalCta } from '@/components/home/FinalCta'
import { HeroSection } from '@/components/home/HeroSection'
import { QuizzesSection } from '@/components/home/QuizzesSection'
import { StepsSection } from '@/components/home/StepsSection'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function HomePage() {
  usePageMeta(
    'Chemia, którą naprawdę zrozumiesz',
    'Zagadnienia i interaktywne quizy z chemii dla uczniów liceum i technikum. Ucz się w swoim tempie, bez zakładania konta.',
  )

  return (
    <>
      <HeroSection />
      <AboutSection />
      <StepsSection />
      <CategoriesSection />
      <QuizzesSection />
      <FinalCta />
    </>
  )
}
