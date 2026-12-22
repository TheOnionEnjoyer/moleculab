import type { ClassLevel, TopicContent } from '../types'

export type ContentMap = Readonly<Record<string, TopicContent>>

/** Treści są dzielone na paczki według klas i pobierane dopiero po otwarciu tematu. */
const loaders: Record<ClassLevel, () => Promise<{ default: ContentMap }>> = {
  1: () => import('./klasa1'),
  2: () => import('./klasa2'),
  3: () => import('./klasa3'),
  4: () => import('./klasa4'),
}

export async function loadTopicContent(level: ClassLevel, slug: string): Promise<TopicContent | undefined> {
  const { default: content } = await loaders[level]()
  return content[slug]
}
