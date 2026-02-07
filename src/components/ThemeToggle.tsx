import type { Theme } from '../hooks/useDarkMode.ts'

interface ThemeToggleProps {
  theme: Theme
  onChange: (theme: Theme) => void
}

const options: { value: Theme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
]

export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  return (
    <div className="inline-flex rounded-md border border-gray-300 dark:border-gray-600 text-xs">
      {options.map((opt, i) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-3 py-1 ${
            i === 0 ? 'rounded-l-md' : ''
          } ${
            i === options.length - 1 ? 'rounded-r-md' : ''
          } ${
            i > 0 ? 'border-l border-gray-300 dark:border-gray-600' : ''
          } ${
            theme === opt.value
              ? 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900'
              : 'bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
