import { PRIORITY_COLORS, PRIORITY_LABELS } from '../lib/constants.ts'

export function PriorityBadge({ priority }: { priority: number }) {
  const colors = PRIORITY_COLORS[priority] || 'bg-gray-200 text-gray-600'
  const label = PRIORITY_LABELS[priority] || `P${priority}`
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${colors}`}>
      {label}
    </span>
  )
}
