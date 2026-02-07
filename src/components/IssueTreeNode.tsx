import type { TreeNode } from '../types/beads.ts'
import { StatusBadge } from './StatusBadge.tsx'
import { PriorityBadge } from './PriorityBadge.tsx'
import { TypeBadge } from './TypeBadge.tsx'

interface IssueTreeNodeProps {
  node: TreeNode
  selectedId: string | null
  isCollapsed: (id: string) => boolean
  onToggle: (id: string) => void
  onSelect: (node: TreeNode) => void
}

export function IssueTreeNode({ node, selectedId, isCollapsed, onToggle, onSelect }: IssueTreeNodeProps) {
  const { issue, children, isContextOnly } = node
  const hasChildren = children.length > 0
  const collapsed = isCollapsed(issue.id)
  const selected = issue.id === selectedId

  return (
    <div className="tree-node" data-issue-id={issue.id}>
      <div
        className={`tree-node-row flex items-center gap-2 px-2 py-1 cursor-pointer rounded text-sm ${
          selected ? 'bg-blue-50 dark:bg-blue-900/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800'
        } ${isContextOnly ? 'opacity-50' : ''}`}
        onClick={() => onSelect(node)}
      >
        {/* Chevron */}
        <span
          className={`w-4 text-center text-xs text-gray-400 flex-shrink-0 ${hasChildren ? 'cursor-pointer' : ''}`}
          onClick={(e) => {
            if (hasChildren) {
              e.stopPropagation()
              onToggle(issue.id)
            }
          }}
        >
          {hasChildren ? (collapsed ? '▶' : '▼') : ''}
        </span>

        {/* ID */}
        <span className="font-mono text-gray-600 dark:text-gray-400 text-xs flex-shrink-0">{issue.id}</span>

        {/* Title */}
        <span className="truncate flex-1 text-gray-900 dark:text-gray-100">{issue.title}</span>

        {/* Badges */}
        <span className="flex items-center gap-1.5 flex-shrink-0">
          <StatusBadge status={issue.status} />
          <PriorityBadge priority={issue.priority} />
          <TypeBadge type={issue.issue_type} />
        </span>
      </div>

      {/* Children */}
      {hasChildren && !collapsed && (
        <div className="tree-children">
          {children.map(child => (
            <IssueTreeNode
              key={child.issue.id}
              node={child}
              selectedId={selectedId}
              isCollapsed={isCollapsed}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}
