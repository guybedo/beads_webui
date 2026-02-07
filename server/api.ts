import type { IncomingMessage, ServerResponse } from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { parseBeadsFile } from './beads-parser.ts'

function sendJson(res: ServerResponse, status: number, data: unknown) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(data))
}

async function handleBrowse(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url || '', `http://${req.headers.host}`)
  const dirPath = url.searchParams.get('path') || os.homedir()
  const resolved = path.resolve(dirPath)

  try {
    const stat = await fs.promises.stat(resolved)
    if (!stat.isDirectory()) {
      sendJson(res, 400, { error: 'Path is not a directory' })
      return
    }
  } catch {
    sendJson(res, 400, { error: 'Path does not exist' })
    return
  }

  const parentPath = resolved === path.parse(resolved).root
    ? null
    : path.dirname(resolved)

  let currentHasBeads = false
  try {
    await fs.promises.access(path.join(resolved, '.beads', 'issues.jsonl'))
    currentHasBeads = true
  } catch {
    // no .beads here
  }

  const dirents = await fs.promises.readdir(resolved, { withFileTypes: true })
  const entries: { name: string; hasBeads: boolean }[] = []

  for (const d of dirents) {
    if (!d.isDirectory() || d.name.startsWith('.')) continue
    let hasBeads = false
    try {
      await fs.promises.access(path.join(resolved, d.name, '.beads', 'issues.jsonl'))
      hasBeads = true
    } catch {
      // no .beads
    }
    entries.push({ name: d.name, hasBeads })
  }

  entries.sort((a, b) => a.name.localeCompare(b.name))

  sendJson(res, 200, { currentPath: resolved, parentPath, currentHasBeads, entries })
}

export function apiRouter(req: IncomingMessage, res: ServerResponse, next: () => void) {
  const url = new URL(req.url || '', `http://${req.headers.host}`)

  if (url.pathname === '/issues' && req.method === 'GET') {
    const dirPath = url.searchParams.get('path')
    if (!dirPath) {
      sendJson(res, 400, { error: 'Missing required query parameter: path' })
      return
    }

    parseBeadsFile(dirPath)
      .then(issues => sendJson(res, 200, issues))
      .catch(err => {
        const message = err instanceof Error ? err.message : 'Unknown error'
        sendJson(res, 500, { error: message })
      })
  } else if (url.pathname === '/browse' && req.method === 'GET') {
    handleBrowse(req, res).catch(err => {
      const message = err instanceof Error ? err.message : 'Unknown error'
      sendJson(res, 500, { error: message })
    })
  } else {
    next()
  }
}
