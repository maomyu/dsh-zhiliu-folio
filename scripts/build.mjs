import { mkdir, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'

const result = await build({
  entryPoints: ['src/client.jsx'],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  minify: true,
  charset: 'utf8',
  external: ['react', 'react-dom'],
  loader: { '.css': 'text' },
  legalComments: 'inline',
  jsx: 'automatic',
  jsxImportSource: 'react',
  // 宿主只给 react / react-dom，没有 react/jsx-runtime：转回 createElement。
  alias: { 'react/jsx-runtime': './src/stage/jsx-runtime.js' },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
})

await mkdir('dist', { recursive: true })
await writeFile(
  'dist/client.js',
  "window.__ModuleLoader__.load({id:'dsh-zhiliu-folio',factory(require){const module={exports:{}};let exports=module.exports;\n" +
    result.outputFiles[0].text +
    '\nreturn module.exports;}});\n',
)
console.log('Built dsh-zhiliu-folio client module')
