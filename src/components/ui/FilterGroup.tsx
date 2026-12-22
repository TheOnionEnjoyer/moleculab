interface FilterGroupProps<T extends string> {
  label: string
  options: readonly { value: T; label: string }[]
  selected: T | null
  onSelect: (value: T | null) => void
}

/** Grupa przełączników: ponowne kliknięcie aktywnej opcji wyłącza filtr. */
export function FilterGroup<T extends string>({ label, options, selected, onSelect }: FilterGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option.value === selected
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(active ? null : option.value)}
            className={`min-h-11 rounded-control border px-3.5 py-2 text-[0.95rem] font-medium transition active:scale-[0.98] ${
              active ? 'border-brand bg-brand text-white' : 'border-line bg-white text-navy hover:border-bond hover:bg-mist'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
