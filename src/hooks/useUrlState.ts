import { useEffect, useRef } from 'react'
import type { FilterState, SortState, SortField, SortDirection, ViewMode } from '../types/beads.ts'

export interface UrlState {
  path: string
  search: string
  statuses: string[]
  types: string[]
  priorities: number[]
  labels: string[]
  sort: SortState
  view: ViewMode
  selected: string | null
}

const defaultSort: SortState = { field: 'updated_at', direction: 'desc' }

export function parseUrlState(): UrlState {
  const params = new URLSearchParams(window.location.search)

  const path = params.get('path') || ''
  const search = params.get('search') || ''
  const statuses = params.get('statuses')?.split(',').filter(Boolean) || []
  const types = params.get('types')?.split(',').filter(Boolean) || []
  const priorities = params.get('priorities')?.split(',').filter(Boolean).map(Number) || []
  const labels = params.get('labels')?.split(',').filter(Boolean) || []

  let sort = defaultSort
  const sortParam = params.get('sort')
  if (sortParam) {
    const [field, direction] = sortParam.split('.')
    if (field && (direction === 'asc' || direction === 'desc')) {
      sort = { field: field as SortField, direction: direction as SortDirection }
    }
  }

  const viewParam = params.get('view')
  const view: ViewMode = viewParam === 'table' ? 'table' : 'tree'

  const selected = params.get('selected') || null

  return { path, search, statuses, types, priorities, labels, sort, view, selected }
}

export function buildSearchParams(state: UrlState): string {
  const params = new URLSearchParams()

  if (state.path) params.set('path', state.path)
  if (state.search) params.set('search', state.search)
  if (state.statuses.length) params.set('statuses', state.statuses.join(','))
  if (state.types.length) params.set('types', state.types.join(','))
  if (state.priorities.length) params.set('priorities', state.priorities.join(','))
  if (state.labels.length) params.set('labels', state.labels.join(','))

  if (state.sort.field !== defaultSort.field || state.sort.direction !== defaultSort.direction) {
    params.set('sort', `${state.sort.field}.${state.sort.direction}`)
  }

  if (state.view !== 'tree') params.set('view', state.view)
  if (state.selected) params.set('selected', state.selected)

  const str = params.toString()
  return str ? `?${str}` : ''
}

interface UseUrlStateInput {
  path: string
  filters: FilterState
  sort: SortState
  view: ViewMode
  selected: string | null
}

export function useUrlState(
  current: UseUrlStateInput,
  onPopState: (state: UrlState) => void,
) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const prevRef = useRef<string>('')

  // Sync state -> URL
  useEffect(() => {
    const state: UrlState = {
      path: current.path,
      search: current.filters.search,
      statuses: current.filters.statuses,
      types: current.filters.types,
      priorities: current.filters.priorities,
      labels: current.filters.labels,
      sort: current.sort,
      view: current.view,
      selected: current.selected,
    }

    const newSearch = buildSearchParams(state)

    if (newSearch === prevRef.current) return

    if (timerRef.current) clearTimeout(timerRef.current)

    timerRef.current = setTimeout(() => {
      const oldSearch = prevRef.current
      prevRef.current = newSearch

      // Determine if we should push or replace
      // Push for path/selection/view changes, replace for filter changes
      const oldParams = new URLSearchParams(oldSearch)
      const newParams = new URLSearchParams(newSearch)
      const shouldPush =
        oldParams.get('path') !== newParams.get('path') ||
        oldParams.get('selected') !== newParams.get('selected') ||
        oldParams.get('view') !== newParams.get('view')

      const url = window.location.pathname + newSearch
      if (shouldPush) {
        window.history.pushState(null, '', url)
      } else {
        window.history.replaceState(null, '', url)
      }
    }, 300)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [current])

  // Listen for popstate (back/forward)
  const onPopStateRef = useRef(onPopState)
  onPopStateRef.current = onPopState

  useEffect(() => {
    const handler = () => {
      const state = parseUrlState()
      onPopStateRef.current(state)
    }
    window.addEventListener('popstate', handler)
    return () => window.removeEventListener('popstate', handler)
  }, [])

  // Initialize prevRef on mount
  useEffect(() => {
    prevRef.current = window.location.search || ''
  }, [])
}
