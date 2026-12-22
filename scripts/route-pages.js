// GitHub Pages serves files, not routes. After the build, write an index.html
// for every page so direct links work and each has its own title.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ROUTES } from '../src/content/routes.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
let shell = await readFile('dist/index.html', 'utf8')

// The Pages preview copies a live site, so keep it out of search results.
if (process.env.GITHUB_PAGES) {
  shell = shell.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />')
}

const page = ({ title, description }) =>
  shell
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace('name="description" content=""', () => `name="description" content="${esc(description)}"`)

for (const route of ROUTES) {
  const dir = join('dist', route.path)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), page(route))
}
await writeFile('dist/404.html', page({ title: 'Page not found | Ethereal Rejuvenation Clinic', description: '' }))
console.log(`Wrote ${ROUTES.length} pages`)
