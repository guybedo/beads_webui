import type { BeadIssue } from '../types/beads.ts'
import { StatusBadge } from './StatusBadge.tsx'
import { PriorityBadge } from './PriorityBadge.tsx'
import { TypeBadge } from './TypeBadge.tsx'
import { formatDate, getDepth } from '../lib/utils.ts'

interface IssueRowProps {
  issue: BeadIssue
  selected: boolean
  onClick: () => void
}

export function IssueRow({ issue, selected, onClick }: IssueRowProps) {
  const depth = getDepth(issue.id)

  return (
    <tr
      data-issue-id={issue.id}
      onClick={onClick}
      className={`cursor-pointer border-b border-gray-100 dark:border-gray-800 transition-colors ${
        selected ? 'bg-blue-50 dark:bg-blue-900/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800'
      }`}
    >
      <td className="px-3 py-2 text-sm font-mono text-gray-600 dark:text-gray-400 whitespace-nowrap">
        <span style={{ paddingLeft: `${depth * 16}px` }}>{issue.id}</span>
      </td>
      <td className="px-3 py-2 text-sm text-gray-900 dark:text-gray-100 max-w-md truncate">{issue.title}</td>
      <td className="px-3 py-2"><StatusBadge status={issue.status} /></td>
      <td className="px-3 py-2"><PriorityBadge priority={issue.priority} /></td>
      <td className="px-3 py-2"><TypeBadge type={issue.issue_type} /></td>
      <td className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400">{issue.assignee || '—'}</td>
      <td className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">{formatDate(issue.updated_at)}</td>
    </tr>
  )
}
