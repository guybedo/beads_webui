import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import type { BeadIssue, ViewMode } from './types/beads.ts'
import { useBeads } from './hooks/useBeads.ts'
import { useFilters } from './hooks/useFilters.ts'
import { PathInput } from './components/PathInput.tsx'
import { FilterBar } from './components/FilterBar.tsx'
import { IssueTable } from './components/IssueTable.tsx'
import { IssueTree } from './components/IssueTree.tsx'
import { IssueDetail } from './components/IssueDetail.tsx'
import { ViewToggle } from './components/ViewToggle.tsx'
import { ThemeToggle } from './components/ThemeToggle.tsx'
import { useDarkMode } from './hooks/useDarkMode.ts'
import { parseUrlState, useUrlState } from './hooks/useUrlState.ts'
import type { UrlState } from './hooks/useUrlState.ts'

const initialUrl = parseUrlState()

function App() {
  const { theme, setTheme } = useDarkMode()
  const { issues, loading, error, loadIssues } = useBeads()
  const { filters, sort, allLabels, filtered, toggleSort, updateFilter, resetFilters, setFilters, setSort } =
    useFilters(
      issues,
      {
        search: initialUrl.search,
        statuses: initialUrl.statuses,
        types: initialUrl.types,
        priorities: initialUrl.priorities,
        labels: initialUrl.labels,
      },
      initialUrl.sort,
    )
  const [selectedId, setSelectedId] = useState<string | null>(initialUrl.selected)
  const [viewMode, setViewMode] = useState<ViewMode>(initialUrl.view)
  const [path, setPath] = useState(initialUrl.path)
  const [focusIssueId, setFocusIssueId] = useState<string | null>(null)

  const selected = useMemo(
    () => issues.find(i => i.id === selectedId) ?? null,
    [issues, selectedId],
  )

  const handleSelect = useCallback((issue: BeadIssue) => {
    setSelectedId(prev => prev === issue.id ? null : issue.id)
  }, [])

  const handleClose = useCallback(() => {
    setSelectedId(null)
  }, [])

  const issueIds = useMemo(() => new Set(issues.map(i => i.id)), [issues])

  const handleSelectById = useCallback((id: string) => {
    setSelectedId(id)
    setFocusIssueId(id)
  }, [])

  const handleFocusDone = useCallback(() => {
    setFocusIssueId(null)
  }, [])

  // Auto-load issues on mount if URL has path
  const mountedRef = useRef(false)
  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true
      if (initialUrl.path) {
        loadIssues(initialUrl.path)
      }
    }
  }, [loadIssues])

  // Auto-select first issue when issues load and nothing is selected
  useEffect(() => {
    if (issues.length > 0 && !selectedId) {
      setSelectedId(filtered.length > 0 ? filtered[0].id : issues[0].id)
    }
  }, [issues]) // eslint-disable-line react-hooks/exhaustive-deps

  // Handle loading from PathInput
  const handleLoad = useCallback((newPath: string) => {
    if (newPath !== path) {
      resetFilters()
      setSelectedId(null)
    }
    setPath(newPath)
    loadIssues(newPath)
  }, [path, resetFilters, loadIssues])

  // Handle popstate (back/forward)
  const handlePopState = useCallback((state: UrlState) => {
    setPath(state.path)
    setFilters({
      search: state.search,
      statuses: state.statuses,
      types: state.types,
      priorities: state.priorities,
      labels: state.labels,
    })
    setSort(state.sort)
    setViewMode(state.view)
    setSelectedId(state.selected)

    // Reload issues if path changed
    if (state.path && state.path !== path) {
      loadIssues(state.path)
    }
  }, [path, setFilters, setSort, loadIssues])

  // Sync state -> URL
  useUrlState(
    {
      path,
      filters,
      sort,
      view: viewMode,
      selected: selectedId,
    },
    handlePopState,
  )

  // Keyboard navigation (table mode only)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedId(null)
        return
      }

      if (viewMode !== 'table' || !selectedId || filtered.length === 0) return

      const idx = filtered.findIndex(i => i.id === selectedId)
      if (idx === -1) return

      if (e.key === 'ArrowDown' && idx < filtered.length - 1) {
        e.preventDefault()
        setSelectedId(filtered[idx + 1].id)
      } else if (e.key === 'ArrowUp' && idx > 0) {
        e.preventDefault()
        setSelectedId(filtered[idx - 1].id)
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [selectedId, filtered, viewMode])

  // Scroll to focused issue in table view
  useEffect(() => {
    if (!focusIssueId || viewMode !== 'table') return
    requestAnimationFrame(() => {
      const el = document.querySelector(`[data-issue-id="${CSS.escape(focusIssueId)}"]`)
      el?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      setFocusIssueId(null)
    })
  }, [focusIssueId, viewMode])

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-gray-900">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="max-w-screen-2xl mx-auto space-y-3">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Beads Viewer</h1>
            {issues.length > 0 && (
              <ViewToggle mode={viewMode} onChange={setViewMode} />
            )}
            <ThemeToggle theme={theme} onChange={setTheme} />
            <div className="flex-1">
              <PathInput path={path} onPathChange={setPath} onLoad={handleLoad} loading={loading} />
            </div>
          </div>

          {error && (
            <div className="px-3 py-2 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-700 dark:text-red-400">
              {error}
            </div>
          )}

          {issues.length > 0 && (
            <FilterBar
              filters={filters}
              allLabels={allLabels}
              onUpdate={updateFilter}
              onReset={resetFilters}
            />
          )}

          {issues.length > 0 && (
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Showing {filtered.length} of {issues.length} issues
            </div>
          )}
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Table area */}
        <div className={`flex-1 overflow-auto ${selected ? 'w-1/2' : 'w-full'}`}>
          {issues.length === 0 && !loading && !error ? (
            <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
              Enter a repository path above to load issues.
            </div>
          ) : loading ? (
            <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
              Loading issues...
            </div>
          ) : viewMode === 'table' ? (
            <IssueTable
              issues={filtered}
              sort={sort}
              selectedId={selectedId}
              onSort={toggleSort}
              onSelect={handleSelect}
            />
          ) : (
            <IssueTree
              issues={filtered}
              allIssues={issues}
              selectedId={selectedId}
              onSelect={handleSelect}
              focusIssueId={focusIssueId}
              onFocusDone={handleFocusDone}
            />
          )}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="w-1/2 flex-shrink-0">
            <IssueDetail issue={selected} onClose={handleClose} onSelectIssueById={handleSelectById} issueIds={issueIds} />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
