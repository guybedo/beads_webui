import type { ViewMode } from '../types/beads.ts'

interface ViewToggleProps {
  mode: ViewMode
  onChange: (mode: ViewMode) => void
}

export function ViewToggle({ mode, onChange }: ViewToggleProps) {
  return (
    <div className="inline-flex rounded-md border border-gray-300 dark:border-gray-600 text-xs">
      <button
        onClick={() => onChange('table')}
        className={`px-3 py-1 rounded-l-md ${
          mode === 'table'
            ? 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900'
            : 'bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
        }`}
      >
        Table
      </button>
      <button
        onClick={() => onChange('tree')}
        className={`px-3 py-1 rounded-r-md border-l border-gray-300 dark:border-gray-600 ${
          mode === 'tree'
            ? 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900'
            : 'bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
        }`}
      >
        Tree
      </button>
    </div>
  )
}
