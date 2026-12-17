import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
  const outputDirectory = resolve(
    vite.config.root,
    vite.config.build.outDir ?? 'dist',
  )
  const htmlPath = resolve(outputDirectory, 'index.html')
  const manifestPath = resolve(outputDirectory, '.vite/manifest.json')
  const [template, manifestContents] = await Promise.all([
    readFile(htmlPath, 'utf8'),
    readFile(manifestPath, 'utf8'),
  ])
  const manifest = JSON.parse(manifestContents)
  let renderedApp = renderToString(
    createElement(StrictMode, null, createElement(App)),
  )

  Object.entries(manifest)
    .filter(([source]) => source.startsWith('src/assets/'))
    .forEach(([source, asset]) => {
      renderedApp = renderedApp.split(`${vite.config.base}${source}`).join(
        `${vite.config.base}${asset.file}`,
      )
    })

  if (renderedApp.includes(`${vite.config.base}src/assets/`)) {
    throw new Error('A prerendered image URL does not match a built asset.')
  }

  if (!template.includes('<!--app-html-->')) {
    throw new Error('The HTML template is missing the prerender insertion point.')
  }

  await writeFile(htmlPath, template.replace('<!--app-html-->', renderedApp))
  console.log('Prerendered React page into dist/index.html')
} finally {
  await vite.close()
}
