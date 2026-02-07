import { TYPE_COLORS } from '../lib/constants.ts'

export function TypeBadge({ type }: { type: string }) {
  const colors = TYPE_COLORS[type] || 'bg-gray-100 text-gray-700'
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${colors}`}>
      {type}
    </span>
  )
}
