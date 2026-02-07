import type { Comment } from '../types/beads.ts'
import { formatDateTime } from '../lib/utils.ts'
import { MarkdownContent } from './MarkdownContent.tsx'

export function CommentList({ comments }: { comments: Comment[] }) {
  if (!comments || comments.length === 0) {
    return <p className="text-sm text-gray-400 italic">No comments</p>
  }

  return (
    <div className="space-y-3">
      {comments.map((c, i) => (
        <div key={i} className="border-l-2 border-gray-200 dark:border-gray-700 pl-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <span className="font-medium text-gray-700 dark:text-gray-300">{c.author}</span>
            <span>{formatDateTime(c.created_at)}</span>
          </div>
          <MarkdownContent content={c.text} className="mt-1" />
        </div>
      ))}
    </div>
  )
}
