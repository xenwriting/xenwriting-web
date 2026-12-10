import { existsSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

/*
  Post-build check: every folder in storys/ that has an index.md must have a
  matching, non-empty index.html in the built site (and so must the site root).

  VitePress exits 0 even when pages silently go missing (e.g. a wrong srcDir),
  so this is what stops an empty or partial site from being deployed.

  Run after `npx vitepress build storys`.
*/

const repoRoot = fileURLToPath(new URL('..', import.meta.url))
const srcDir = join(repoRoot, 'storys')
const distDir = join(srcDir, '.vitepress', 'dist')

// folders in storys/ that are never built into pages
const IGNORED = new Set(['.vitepress', 'public', 'node_modules', 'components'])

function foldersWithIndex(dir) {
  const found = []
  if (existsSync(join(dir, 'index.md'))) found.push(dir)
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || IGNORED.has(entry.name)) continue
    found.push(...foldersWithIndex(join(dir, entry.name)))
  }
  return found
}

if (!existsSync(distDir)) {
  console.error(`✗ No build output at ${relative(repoRoot, distDir)}. Run the build first.`)
  process.exit(1)
}

const folders = foldersWithIndex(srcDir)
if (folders.length === 0) {
  console.error(`✗ Found no index.md files under ${relative(repoRoot, srcDir)}; is this the right directory?`)
  process.exit(1)
}

const problems = []
for (const folder of folders) {
  const rel = relative(srcDir, folder)
  const label = rel === '' ? 'index.html' : `${rel}/index.html`
  const built = join(distDir, rel, 'index.html')
  if (!existsSync(built)) {
    problems.push(`missing:  ${label}`)
  } else if (statSync(built).size === 0) {
    problems.push(`empty:    ${label}`)
  }
}

if (problems.length > 0) {
  console.error(`✗ ${problems.length} of ${folders.length} expected index.html files are not in the build:\n`)
  for (const p of problems) console.error(`  ${p}`)
  process.exit(1)
}

console.log(`✓ All ${folders.length} index.html files are present in the build.`)
