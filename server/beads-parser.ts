import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline'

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

export async function parseBeadsFile(dirPath: string): Promise<BeadIssue[]> {
  const filePath = path.join(dirPath, '.beads', 'issues.jsonl')

  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`)
  }

  const issues: BeadIssue[] = []
  const fileStream = fs.createReadStream(filePath, { encoding: 'utf-8' })
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity })

  for await (const line of rl) {
    const trimmed = line.trim()
    if (!trimmed) continue
    try {
      const parsed = JSON.parse(trimmed) as BeadIssue
      issues.push(parsed)
    } catch {
      // skip malformed lines
    }
  }

  return issues
}
