// Renders the home page to static HTML and writes it into dist/index.html, so
// every word on the page is in the served HTML, readable without JavaScript.
// The client bundle then hydrates it (src/main.jsx).
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href)

const file = `${root}dist/index.html`
const tpl = readFileSync(file, 'utf8')
const marker = '<div id="root"></div>'
if (!tpl.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`)

writeFileSync(file, tpl.replace(marker, () => `<div id="root">${render()}</div>`))
rmSync(`${root}dist-ssr`, { recursive: true, force: true })
console.log('prerender: dist/index.html written')
