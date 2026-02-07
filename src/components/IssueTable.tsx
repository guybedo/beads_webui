import type { BeadIssue, SortState, SortField } from '../types/beads.ts'
import { IssueRow } from './IssueRow.tsx'

interface IssueTableProps {
  issues: BeadIssue[]
  sort: SortState
  selectedId: string | null
  onSort: (field: SortField) => void
  onSelect: (issue: BeadIssue) => void
}

const columns: { field: SortField; label: string }[] = [
  { field: 'id', label: 'ID' },
  { field: 'title', label: 'Title' },
  { field: 'status', label: 'Status' },
  { field: 'priority', label: 'Priority' },
  { field: 'issue_type', label: 'Type' },
  { field: 'assignee', label: 'Assignee' },
  { field: 'updated_at', label: 'Updated' },
]

function SortIndicator({ field, sort }: { field: SortField; sort: SortState }) {
  if (sort.field !== field) return <span className="text-gray-300 dark:text-gray-600 ml-1">&updownarrow;</span>
  return <span className="ml-1">{sort.direction === 'asc' ? '&uarr;' : '&darr;'}</span>
}

export function IssueTable({ issues, sort, selectedId, onSort, onSelect }: IssueTableProps) {
  if (issues.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 dark:text-gray-500">
        No issues match the current filters.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
            {columns.map(col => (
              <th
                key={col.field}
                onClick={() => onSort(col.field)}
                className="px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer select-none hover:text-gray-700 dark:hover:text-gray-200"
              >
                {col.label}
                <SortIndicator field={col.field} sort={sort} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {issues.map(issue => (
            <IssueRow
              key={issue.id}
              issue={issue}
              selected={issue.id === selectedId}
              onClick={() => onSelect(issue)}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
