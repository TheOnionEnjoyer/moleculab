import type { CategoryId } from '@/data/types'

/** Jedyne miejsce, w którym zdefiniowane są adresy podstron. */
export const paths = {
  home: '/',
  topics: '/tematy',
  topic: (slug: string) => `/tematy/${slug}`,
  category: (id: CategoryId) => `/tematy?kategoria=${id}`,
  quizzes: '/quizy',
  quiz: (id: string) => `/quizy/${id}`,
  about: '/o-nas',
  privacy: '/polityka-prywatnosci',
} as const

export const mainNavigation = [
  { to: paths.home, label: 'Start' },
  { to: paths.topics, label: 'Tematy' },
  { to: paths.quizzes, label: 'Quizy' },
  { to: paths.about, label: 'O nas' },
] as const
