import { useState, useCallback } from 'react'
import type { TreeNode } from '../types/beads.ts'
import { collectAllParentIds, getParentId } from '../lib/utils.ts'

export function useTreeState(roots: TreeNode[]) {
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(new Set())

  const isCollapsed = useCallback(
    (id: string) => collapsedIds.has(id),
    [collapsedIds],
  )

  const toggle = useCallback((id: string) => {
    setCollapsedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const expandAll = useCallback(() => {
    setCollapsedIds(new Set())
  }, [])

  const collapseAll = useCallback(() => {
    setCollapsedIds(collectAllParentIds(roots))
  }, [roots])

  const expandTo = useCallback((id: string) => {
    setCollapsedIds(prev => {
      const next = new Set(prev)
      let parentId = getParentId(id)
      while (parentId !== null) {
        next.delete(parentId)
        parentId = getParentId(parentId)
      }
      return next
    })
  }, [])

  return { isCollapsed, toggle, expandAll, collapseAll, expandTo }
}
