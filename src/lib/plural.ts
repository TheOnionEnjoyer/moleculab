/** Polska odmiana rzeczownika po liczebniku: plural(5, 'temat', 'tematy', 'tematów') → „5 tematów”. */
export function plural(count: number, one: string, few: string, many: string): string {
  const lastTwo = count % 100
  const last = count % 10
  if (count === 1) return `${count} ${one}`
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return `${count} ${few}`
  return `${count} ${many}`
}

export const pluralTopics = (n: number) => plural(n, 'temat', 'tematy', 'tematów')
export const pluralQuestions = (n: number) => plural(n, 'pytanie', 'pytania', 'pytań')
export const pluralQuizzes = (n: number) => plural(n, 'quiz', 'quizy', 'quizów')
