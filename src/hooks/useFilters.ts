import { useState, useMemo, useCallback } from 'react'
import type { BeadIssue, FilterState, SortState, SortField } from '../types/beads.ts'

export const defaultFilters: FilterState = {
  search: '',
  statuses: [],
  types: [],
  priorities: [],
  labels: [],
}

export const defaultSort: SortState = {
  field: 'updated_at',
  direction: 'desc',
}

export function useFilters(
  issues: BeadIssue[],
  initialFilters?: Partial<FilterState>,
  initialSort?: Partial<SortState>,
) {
  const [filters, setFilters] = useState<FilterState>({ ...defaultFilters, ...initialFilters })
  const [sort, setSort] = useState<SortState>({ ...defaultSort, ...initialSort })

  const allLabels = useMemo(() => {
    const s = new Set<string>()
    for (const issue of issues) {
      if (issue.labels) {
        for (const l of issue.labels) s.add(l)
      }
    }
    return Array.from(s).sort()
  }, [issues])

  const toggleSort = useCallback((field: SortField) => {
    setSort(prev =>
      prev.field === field
        ? { field, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { field, direction: 'asc' }
    )
  }, [])

  const updateFilter = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters)
  }, [])

  const filtered = useMemo(() => {
    let result = issues

    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(i =>
        i.id.toLowerCase().includes(q) ||
        i.title.toLowerCase().includes(q) ||
        (i.assignee && i.assignee.toLowerCase().includes(q))
      )
    }

    if (filters.statuses.length > 0) {
      result = result.filter(i => filters.statuses.includes(i.status))
    }

    if (filters.types.length > 0) {
      result = result.filter(i => filters.types.includes(i.issue_type))
    }

    if (filters.priorities.length > 0) {
      result = result.filter(i => filters.priorities.includes(i.priority))
    }

    if (filters.labels.length > 0) {
      result = result.filter(i =>
        i.labels && filters.labels.some(l => i.labels.includes(l))
      )
    }

    result = [...result].sort((a, b) => {
      const dir = sort.direction === 'asc' ? 1 : -1
      const av = a[sort.field]
      const bv = b[sort.field]
      if (av == null && bv == null) return 0
      if (av == null) return 1
      if (bv == null) return -1
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir
      return String(av).localeCompare(String(bv)) * dir
    })

    return result
  }, [issues, filters, sort])

  return { filters, sort, allLabels, filtered, toggleSort, updateFilter, resetFilters, setFilters, setSort }
}
