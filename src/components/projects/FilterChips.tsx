import { useId } from 'react'
import './FilterChips.css'

type FilterOption<T extends string> = {
  value: T
  label: string
  member?: string
  sharedLabel?: boolean
}

type FilterChipsProps<T extends string> = {
  label: string
  allLabel: string
  options: FilterOption<T>[]
  selected: T | undefined
  onSelect: (value: T | undefined) => void
}

export default function FilterChips<T extends string>({
  label,
  allLabel,
  options,
  selected,
  onSelect,
}: FilterChipsProps<T>) {
  const labelId = useId()

  function select(value: T | undefined) {
    if (value !== selected) onSelect(value)
  }

  return (
    <div className="filter-chips" role="group" aria-labelledby={labelId}>
      <span className="filter-chips-label" id={labelId} dir="auto">
        {label}
      </span>
      <div className="filter-chips-options">
        <button
          className="filter-chips-chip"
          type="button"
          aria-pressed={selected === undefined}
          dir="auto"
          onClick={() => select(undefined)}
        >
          {allLabel}
        </button>
        {options.map((option) => (
          <button
            key={option.value}
            className="filter-chips-chip"
            type="button"
            aria-pressed={selected === option.value}
            onClick={() => select(option.value)}
          >
            {option.member !== undefined && (
              <span
                className="filter-chips-dot"
                data-member={option.member}
                aria-hidden="true"
              />
            )}
            <bdi className={option.sharedLabel ? 'shared-text' : undefined}>
              {option.label}
            </bdi>
          </button>
        ))}
      </div>
    </div>
  )
}
