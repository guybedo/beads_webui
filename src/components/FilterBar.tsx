import type { FilterState } from '../types/beads.ts'
import { ALL_STATUSES, ALL_TYPES, ALL_PRIORITIES, PRIORITY_LABELS } from '../lib/constants.ts'
import { statusLabel } from '../lib/utils.ts'

interface FilterBarProps {
  filters: FilterState
  allLabels: string[]
  onUpdate: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  onReset: () => void
}

function MultiSelect<T extends string | number>({
  label,
  options,
  selected,
  onChange,
  renderOption,
}: {
  label: string
  options: T[]
  selected: T[]
  onChange: (val: T[]) => void
  renderOption: (opt: T) => string
}) {
  const toggle = (opt: T) => {
    onChange(
      selected.includes(opt)
        ? selected.filter(s => s !== opt)
        : [...selected, opt]
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="text-xs font-medium text-gray-500 dark:text-gray-400 mr-1">{label}:</span>
      {options.map(opt => (
        <button
          key={String(opt)}
          type="button"
          onClick={() => toggle(opt)}
          className={`px-2 py-0.5 rounded text-xs font-medium border transition-colors ${
            selected.includes(opt)
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-blue-400'
          }`}
        >
          {renderOption(opt)}
        </button>
      ))}
    </div>
  )
}

export function FilterBar({ filters, allLabels, onUpdate, onReset }: FilterBarProps) {
  const hasFilters = filters.search || filters.statuses.length || filters.types.length ||
    filters.priorities.length || filters.labels.length

  return (
    <div className="space-y-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={filters.search}
          onChange={e => onUpdate('search', e.target.value)}
          placeholder="Search by ID, title, or assignee..."
          className="flex-1 px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="px-3 py-1.5 text-xs text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Clear
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <MultiSelect
          label="Status"
          options={ALL_STATUSES}
          selected={filters.statuses}
          onChange={val => onUpdate('statuses', val)}
          renderOption={statusLabel}
        />
        <MultiSelect
          label="Type"
          options={ALL_TYPES}
          selected={filters.types}
          onChange={val => onUpdate('types', val)}
          renderOption={t => t}
        />
        <MultiSelect
          label="Priority"
          options={ALL_PRIORITIES}
          selected={filters.priorities}
          onChange={val => onUpdate('priorities', val)}
          renderOption={p => PRIORITY_LABELS[p] || `P${p}`}
        />
        {allLabels.length > 0 && (
          <MultiSelect
            label="Labels"
            options={allLabels}
            selected={filters.labels}
            onChange={val => onUpdate('labels', val)}
            renderOption={l => l}
          />
        )}
      </div>
    </div>
  )
}
