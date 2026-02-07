import type { BeadIssue } from '../types/beads.ts'
import { StatusBadge } from './StatusBadge.tsx'
import { PriorityBadge } from './PriorityBadge.tsx'
import { TypeBadge } from './TypeBadge.tsx'
import { CommentList } from './CommentList.tsx'
import { MarkdownContent } from './MarkdownContent.tsx'
import { formatDateTime, getParentId } from '../lib/utils.ts'

interface IssueDetailProps {
  issue: BeadIssue
  onClose: () => void
  onSelectIssueById?: (id: string) => void
  issueIds?: Set<string>
}

export function IssueDetail({ issue, onClose, onSelectIssueById, issueIds }: IssueDetailProps) {
  const parentId = getParentId(issue.id)

  return (
    <div className="border-l border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 overflow-y-auto h-full">
      <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 truncate mr-2">{issue.title}</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xl leading-none flex-shrink-0"
          aria-label="Close"
        >
          &times;
        </button>
      </div>

      <div className="p-4 space-y-5">
        {/* Badges row */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-mono text-sm text-gray-500 dark:text-gray-400">{issue.id}</span>
          <StatusBadge status={issue.status} />
          <PriorityBadge priority={issue.priority} />
          <TypeBadge type={issue.issue_type} />
        </div>

        {/* Metadata */}
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <dt className="text-gray-500 dark:text-gray-400">Assignee</dt>
          <dd className="text-gray-900 dark:text-gray-100">{issue.assignee || '—'}</dd>

          <dt className="text-gray-500 dark:text-gray-400">Created</dt>
          <dd className="text-gray-900 dark:text-gray-100">{formatDateTime(issue.created_at)}</dd>

          <dt className="text-gray-500 dark:text-gray-400">Updated</dt>
          <dd className="text-gray-900 dark:text-gray-100">{formatDateTime(issue.updated_at)}</dd>

          {issue.closed_at && (
            <>
              <dt className="text-gray-500 dark:text-gray-400">Closed</dt>
              <dd className="text-gray-900 dark:text-gray-100">{formatDateTime(issue.closed_at)}</dd>
            </>
          )}

          {parentId && (
            <>
              <dt className="text-gray-500 dark:text-gray-400">Parent</dt>
              <dd className="font-mono text-gray-900 dark:text-gray-100">
                {onSelectIssueById && issueIds?.has(parentId) ? (
                  <button
                    onClick={() => onSelectIssueById(parentId)}
                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                  >
                    {parentId}
                  </button>
                ) : (
                  <span>{parentId}</span>
                )}
              </dd>
            </>
          )}
        </dl>

        {/* Labels */}
        {issue.labels && issue.labels.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Labels</h3>
            <div className="flex flex-wrap gap-1">
              {issue.labels.map(l => (
                <span key={l} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded text-xs">
                  {l}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Description */}
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Description</h3>
          {issue.description ? (
            <MarkdownContent content={issue.description} />
          ) : (
            <p className="text-sm text-gray-400 italic">No description</p>
          )}
        </div>

        {/* Dependencies */}
        {issue.dependencies && issue.dependencies.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Dependencies</h3>
            <ul className="space-y-1">
              {issue.dependencies.map((dep, i) => (
                <li key={i} className="text-sm text-gray-700 dark:text-gray-300">
                  {onSelectIssueById && issueIds?.has(dep.issue_id) ? (
                    <button
                      onClick={() => onSelectIssueById(dep.issue_id)}
                      className="font-mono text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                    >
                      {dep.issue_id}
                    </button>
                  ) : (
                    <span className="font-mono">{dep.issue_id}</span>
                  )}
                  {' '}
                  <span className="text-gray-400">{dep.type}</span>
                  {' '}
                  {onSelectIssueById && issueIds?.has(dep.depends_on_id) ? (
                    <button
                      onClick={() => onSelectIssueById(dep.depends_on_id)}
                      className="font-mono text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                    >
                      {dep.depends_on_id}
                    </button>
                  ) : (
                    <span className="font-mono">{dep.depends_on_id}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Comments */}
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
            Comments ({issue.comments?.length || 0})
          </h3>
          <CommentList comments={issue.comments || []} />
        </div>
      </div>
    </div>
  )
}
