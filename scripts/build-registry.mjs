// Builds registry.json from docs/components/*.mdx frontmatter and checks that every
// component has the full set of files. Run with --check to fail instead of writing.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { basename, join } from "node:path"

const root = new URL("..", import.meta.url).pathname
const uiDir = join(root, "src/components/ui")
const docsDir = join(root, "docs/components")
const check = process.argv.includes("--check")
const errors = []

function frontmatter(file) {
  const match = /^---\n([\s\S]*?)\n---/.exec(readFileSync(file, "utf8"))
  if (!match) return null
  const data = {}
  for (const line of match[1].split("\n")) {
    const m = /^([A-Za-z]+):\s*(.*)$/.exec(line)
    if (!m) continue
    const value = m[2].trim()
    data[m[1]] = /^\[.*\]$/.test(value)
      ? value.slice(1, -1).split(",").map((s) => s.trim()).filter(Boolean)
      : value.replace(/^["']|["']$/g, "")
  }
  return data
}

const names = readdirSync(uiDir)
  .filter((f) => f.endsWith(".tsx") && !f.includes(".test.") && !f.includes(".stories."))
  .map((f) => basename(f, ".tsx"))
  .sort()

const index = readFileSync(join(root, "src/index.ts"), "utf8")
const components = []

for (const name of names) {
  for (const required of [`src/components/ui/${name}.test.tsx`, `src/components/ui/${name}.stories.tsx`, `docs/components/${name}.mdx`]) {
    if (!existsSync(join(root, required))) errors.push(`${name}: missing ${required}`)
  }
  if (!index.includes(`"./components/ui/${name}"`)) errors.push(`${name}: not exported from src/index.ts`)

  const docPath = join(docsDir, `${name}.mdx`)
  if (!existsSync(docPath)) continue
  const fm = frontmatter(docPath)
  if (!fm) {
    errors.push(`${name}: docs/components/${name}.mdx has no frontmatter`)
    continue
  }
  for (const key of ["title", "summary", "exports", "since"]) {
    if (!fm[key] || fm[key].length === 0) errors.push(`${name}: frontmatter is missing "${key}"`)
  }
  const source = readFileSync(join(uiDir, `${name}.tsx`), "utf8")
  for (const exported of fm.exports ?? []) {
    if (!new RegExp(`\\b${exported}\\b`).test(source)) errors.push(`${name}: frontmatter lists export "${exported}" not found in source`)
  }
  components.push({
    name,
    title: fm.title,
    summary: fm.summary,
    exports: fm.exports ?? [],
    keywords: fm.keywords ?? [],
    since: fm.since,
    source: `src/components/ui/${name}.tsx`,
    docs: `docs/components/${name}.mdx`,
  })
}

for (const doc of readdirSync(docsDir).filter((f) => f.endsWith(".mdx"))) {
  if (!names.includes(basename(doc, ".mdx"))) errors.push(`docs/components/${doc}: no matching component source`)
}

const output = JSON.stringify({ components }, null, 2) + "\n"
const target = join(root, "registry.json")

if (check) {
  const current = existsSync(target) ? readFileSync(target, "utf8") : ""
  if (current !== output) errors.push("registry.json is out of date; run `pnpm registry`")
} else {
  writeFileSync(target, output)
}

if (errors.length > 0) {
  console.error(errors.map((e) => `- ${e}`).join("\n"))
  process.exit(1)
}
console.log(`registry ${check ? "ok" : "written"}: ${components.length} components`)
