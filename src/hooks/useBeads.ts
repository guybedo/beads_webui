import { useState, useCallback } from 'react'
import type { BeadIssue } from '../types/beads.ts'
import { fetchIssues } from '../lib/api.ts'

interface UseBeadsResult {
  issues: BeadIssue[]
  loading: boolean
  error: string | null
  loadIssues: (path: string) => Promise<void>
}

export function useBeads(): UseBeadsResult {
  const [issues, setIssues] = useState<BeadIssue[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadIssues = useCallback(async (path: string) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchIssues(path)
      setIssues(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load issues')
      setIssues([])
    } finally {
      setLoading(false)
    }
  }, [])

  return { issues, loading, error, loadIssues }
}
