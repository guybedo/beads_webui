export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export function getParentId(id: string): string | null {
  const lastDot = id.lastIndexOf('.')
  if (lastDot === -1) return null
  return id.substring(0, lastDot)
}

export function getDepth(id: string): number {
  return id.split('.').length - 1
}

import type { BeadIssue, TreeNode } from '../types/beads.ts'

export function buildTree(filteredIssues: BeadIssue[], allIssues: BeadIssue[]): TreeNode[] {
  const allById = new Map<string, BeadIssue>()
  for (const issue of allIssues) {
    allById.set(issue.id, issue)
  }

  const filteredIds = new Set(filteredIssues.map(i => i.id))

  // Collect all required IDs: filtered + ancestors needed for structure
  const requiredIds = new Set<string>(filteredIds)
  for (const issue of filteredIssues) {
    let parentId = getParentId(issue.id)
    while (parentId !== null) {
      if (requiredIds.has(parentId)) break
      if (allById.has(parentId)) {
        requiredIds.add(parentId)
      }
      parentId = getParentId(parentId)
    }
  }

  // Create TreeNode for every required ID
  const nodeMap = new Map<string, TreeNode>()
  for (const id of requiredIds) {
    const issue = allById.get(id)
    if (!issue) continue
    nodeMap.set(id, {
      issue,
      children: [],
      isContextOnly: !filteredIds.has(id),
    })
  }

  // Link children to parents; collect roots
  const roots: TreeNode[] = []
  for (const [id, node] of nodeMap) {
    const parentId = getParentId(id)
    if (parentId !== null && nodeMap.has(parentId)) {
      nodeMap.get(parentId)!.children.push(node)
    } else {
      roots.push(node)
    }
  }

  // Sort children at each level by ID
  const sortChildren = (nodes: TreeNode[]) => {
    nodes.sort((a, b) => a.issue.id.localeCompare(b.issue.id))
    for (const node of nodes) {
      sortChildren(node.children)
    }
  }
  sortChildren(roots)

  return roots
}

export function collectAllParentIds(roots: TreeNode[]): Set<string> {
  const ids = new Set<string>()
  const walk = (nodes: TreeNode[]) => {
    for (const node of nodes) {
      if (node.children.length > 0) {
        ids.add(node.issue.id)
        walk(node.children)
      }
    }
  }
  walk(roots)
  return ids
}

export function statusLabel(status: string): string {
  return status.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}
