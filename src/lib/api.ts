import type { BeadIssue } from '../types/beads.ts'

export interface DirEntry {
  name: string
  hasBeads: boolean
}

export interface BrowseResponse {
  currentPath: string
  parentPath: string | null
  currentHasBeads: boolean
  entries: DirEntry[]
}

export async function fetchIssues(dirPath: string): Promise<BeadIssue[]> {
  const res = await fetch(`/api/issues?path=${encodeURIComponent(dirPath)}`)
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }))
    throw new Error(body.error || `HTTP ${res.status}`)
  }
  return res.json()
}

export async function fetchBrowse(dirPath?: string): Promise<BrowseResponse> {
  const params = dirPath ? `?path=${encodeURIComponent(dirPath)}` : ''
  const res = await fetch(`/api/browse${params}`)
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }))
    throw new Error(body.error || `HTTP ${res.status}`)
  }
  return res.json()
}
