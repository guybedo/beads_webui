import { STATUS_COLORS } from '../lib/constants.ts'
import { statusLabel } from '../lib/utils.ts'

export function StatusBadge({ status }: { status: string }) {
  const colors = STATUS_COLORS[status] || 'bg-gray-100 text-gray-700'
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${colors}`}>
      {statusLabel(status)}
    </span>
  )
}
