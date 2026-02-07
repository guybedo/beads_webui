import { useState } from 'react'
import { DirectoryBrowser } from './DirectoryBrowser.tsx'

interface PathInputProps {
  path: string
  onPathChange: (path: string) => void
  onLoad: (path: string) => void
  loading: boolean
}

export function PathInput({ path, onPathChange, onLoad, loading }: PathInputProps) {
  const [browseOpen, setBrowseOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = path.trim()
    if (trimmed) onLoad(trimmed)
  }

  const handleBrowseSelect = (selectedPath: string) => {
    onPathChange(selectedPath)
    onLoad(selectedPath)
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={path}
          onChange={e => onPathChange(e.target.value)}
          placeholder="Enter path to repo with .beads/issues.jsonl"
          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={loading}
        />
        <button
          type="button"
          onClick={() => setBrowseOpen(true)}
          disabled={loading}
          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Browse
        </button>
        <button
          type="submit"
          disabled={loading || !path.trim()}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Loading...' : 'Load'}
        </button>
      </form>
      <DirectoryBrowser
        open={browseOpen}
        onClose={() => setBrowseOpen(false)}
        onSelect={handleBrowseSelect}
      />
    </>
  )
}
