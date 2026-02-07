import { useState, useEffect, useCallback } from 'react'
import { fetchBrowse } from '../lib/api.ts'
import type { DirEntry } from '../lib/api.ts'

interface DirectoryBrowserProps {
  open: boolean
  onClose: () => void
  onSelect: (path: string) => void
}

export function DirectoryBrowser({ open, onClose, onSelect }: DirectoryBrowserProps) {
  const [currentPath, setCurrentPath] = useState('')
  const [parentPath, setParentPath] = useState<string | null>(null)
  const [currentHasBeads, setCurrentHasBeads] = useState(false)
  const [entries, setEntries] = useState<DirEntry[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const navigate = useCallback(async (dirPath?: string) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchBrowse(dirPath)
      setCurrentPath(data.currentPath)
      setParentPath(data.parentPath)
      setCurrentHasBeads(data.currentHasBeads)
      setEntries(data.entries)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to browse')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (open) navigate()
  }, [open, navigate])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const handleSelect = () => {
    onSelect(currentPath)
    onClose()
  }

  const handleEntryClick = (name: string) => {
    navigate(currentPath + '/' + name)
  }

  const handleEntryDoubleClick = (entry: DirEntry) => {
    if (entry.hasBeads) {
      onSelect(currentPath + '/' + entry.name)
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Browse Directories</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-xl leading-none"
          >
            &times;
          </button>
        </div>

        {/* Path bar */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800">
          <button
            onClick={() => parentPath && navigate(parentPath)}
            disabled={!parentPath || loading}
            className="px-2 py-1 text-sm rounded hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
            title="Up"
          >
            &uarr;
          </button>
          <span className="text-sm font-mono text-gray-700 dark:text-gray-300 truncate flex-1" title={currentPath}>
            {currentPath}
          </span>
          {currentHasBeads && (
            <span className="text-xs bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 px-1.5 py-0.5 rounded font-medium shrink-0">
              .beads
            </span>
          )}
        </div>

        {/* Directory list */}
        <div className="flex-1 overflow-y-auto min-h-0">
          {loading && (
            <div className="p-4 text-sm text-gray-500 dark:text-gray-400 text-center">Loading...</div>
          )}
          {error && (
            <div className="p-4 text-sm text-red-600 dark:text-red-400 text-center">{error}</div>
          )}
          {!loading && !error && entries.length === 0 && (
            <div className="p-4 text-sm text-gray-400 dark:text-gray-500 text-center">No subdirectories</div>
          )}
          {!loading && !error && entries.map(entry => (
            <button
              key={entry.name}
              onClick={() => handleEntryClick(entry.name)}
              onDoubleClick={() => handleEntryDoubleClick(entry)}
              className="w-full flex items-center gap-2 px-4 py-2 text-left hover:bg-blue-50 dark:hover:bg-blue-900/20 text-sm"
            >
              <span className="text-gray-400">&#128193;</span>
              <span className="text-gray-900 dark:text-gray-100 truncate flex-1">{entry.name}</span>
              {entry.hasBeads && (
                <span className="text-xs bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 px-1.5 py-0.5 rounded font-medium shrink-0">
                  .beads
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={handleSelect}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            Select
          </button>
        </div>
      </div>
    </div>
  )
}
