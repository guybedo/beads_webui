import { useMemo, useCallback, useEffect } from 'react'
import type { BeadIssue, TreeNode } from '../types/beads.ts'
import { buildTree } from '../lib/utils.ts'
import { useTreeState } from '../hooks/useTreeState.ts'
import { IssueTreeNode } from './IssueTreeNode.tsx'

interface IssueTreeProps {
  issues: BeadIssue[]
  allIssues: BeadIssue[]
  selectedId: string | null
  onSelect: (issue: BeadIssue) => void
  focusIssueId?: string | null
  onFocusDone?: () => void
}

export function IssueTree({ issues, allIssues, selectedId, onSelect, focusIssueId, onFocusDone }: IssueTreeProps) {
  const roots = useMemo(() => buildTree(issues, allIssues), [issues, allIssues])
  const { isCollapsed, toggle, expandAll, collapseAll, expandTo } = useTreeState(roots)

  const handleSelect = useCallback(
    (node: TreeNode) => onSelect(node.issue),
    [onSelect],
  )

  // When focusIssueId changes, expand ancestors and scroll into view
  useEffect(() => {
    if (!focusIssueId) return
    expandTo(focusIssueId)
    // Scroll after React renders the expanded nodes
    requestAnimationFrame(() => {
      const el = document.querySelector(`[data-issue-id="${CSS.escape(focusIssueId)}"]`)
      el?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      onFocusDone?.()
    })
  }, [focusIssueId, expandTo, onFocusDone])

  if (issues.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 dark:text-gray-500">
        No issues match the current filters.
      </div>
    )
  }

  return (
    <div className="p-3">
      <div className="flex gap-2 mb-3">
        <button
          onClick={expandAll}
          className="px-2 py-1 text-xs text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          Expand all
        </button>
        <button
          onClick={collapseAll}
          className="px-2 py-1 text-xs text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          Collapse all
        </button>
      </div>

      {roots.map(root => (
        <IssueTreeNode
          key={root.issue.id}
          node={root}
          selectedId={selectedId}
          isCollapsed={isCollapsed}
          onToggle={toggle}
          onSelect={handleSelect}
        />
      ))}
    </div>
  )
}
