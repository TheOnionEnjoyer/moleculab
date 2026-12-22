export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-5 py-2.5 text-center font-semibold leading-tight ' +
  'transition duration-200 ease-out-soft active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white not-disabled:hover:bg-navy not-disabled:hover:shadow-lift',
  secondary: 'border border-bond bg-white text-brand hover:border-brand hover:bg-mist',
  ghost: 'text-brand hover:bg-sky',
  light: 'bg-sky text-navy hover:bg-white',
}

export function buttonClass(variant: ButtonVariant = 'primary', extra = '') {
  return `${base} ${variants[variant]} ${extra}`
}
