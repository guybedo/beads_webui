# bdview

A web viewer for [Beads](https://github.com/beads-project/beads) issues. Loads `.beads/issues.jsonl` files from local repositories and displays them in an interactive UI with tree and table views, filtering, and a detail panel.

## Features

- **Tree & table views** — hierarchical tree view (default) or sortable table
- **Filtering** — search by ID/title/assignee, filter by status, type, priority, and labels
- **Detail panel** — click any issue to see full details, markdown-rendered descriptions and comments
- **Clickable dependencies** — navigate between related issues via dependency links
- **Dark mode** — light, dark, or system theme with persistence
- **URL state** — filters, selection, and view mode are synced to the URL for sharing and back/forward navigation

## Getting started

```bash
npm install
npm run dev
```

Open the app in your browser, enter a path to a repository containing a `.beads/issues.jsonl` file, and click Load.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Lint with ESLint |

## Tech stack

React 19, TypeScript, Tailwind CSS v4, Vite 7
