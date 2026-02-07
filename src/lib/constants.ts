export const STATUS_COLORS: Record<string, string> = {
  open: 'bg-green-100 text-green-800',
  in_progress: 'bg-blue-100 text-blue-800',
  blocked: 'bg-red-100 text-red-800',
  deferred: 'bg-yellow-100 text-yellow-800',
  closed: 'bg-gray-100 text-gray-600',
  tombstone: 'bg-gray-200 text-gray-400',
}

export const PRIORITY_COLORS: Record<number, string> = {
  0: 'bg-red-600 text-white',
  1: 'bg-orange-500 text-white',
  2: 'bg-yellow-400 text-yellow-900',
  3: 'bg-sky-200 text-sky-800',
  4: 'bg-gray-200 text-gray-600',
}

export const PRIORITY_LABELS: Record<number, string> = {
  0: 'P0',
  1: 'P1',
  2: 'P2',
  3: 'P3',
  4: 'P4',
}

export const TYPE_COLORS: Record<string, string> = {
  bug: 'bg-red-100 text-red-700',
  feature: 'bg-purple-100 text-purple-700',
  task: 'bg-blue-100 text-blue-700',
  epic: 'bg-indigo-100 text-indigo-700',
  chore: 'bg-gray-100 text-gray-700',
}

export const ALL_STATUSES = ['open', 'in_progress', 'blocked', 'deferred', 'closed', 'tombstone']
export const ALL_TYPES = ['bug', 'feature', 'task', 'epic', 'chore']
export const ALL_PRIORITIES = [0, 1, 2, 3, 4]
