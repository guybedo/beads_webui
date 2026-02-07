export interface Dependency {
  issue_id: string
  depends_on_id: string
  type: string
}

export interface Comment {
  author: string
  text: string
  created_at: string
}

export interface BeadIssue {
  id: string
  title: string
  description: string
  status: string
  priority: number
  issue_type: string
  assignee: string
  labels: string[]
  created_at: string
  updated_at: string
  closed_at: string | null
  dependencies: Dependency[]
  comments: Comment[]
  [key: string]: unknown
}

export interface FilterState {
  search: string
  statuses: string[]
  types: string[]
  priorities: number[]
  labels: string[]
}

export type ViewMode = 'table' | 'tree'

export interface TreeNode {
  issue: BeadIssue
  children: TreeNode[]
  isContextOnly: boolean
}

export type SortField = 'id' | 'title' | 'status' | 'priority' | 'issue_type' | 'assignee' | 'updated_at' | 'created_at'
export type SortDirection = 'asc' | 'desc'

export interface SortState {
  field: SortField
  direction: SortDirection
}
