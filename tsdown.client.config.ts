import { defineConfig } from 'tsdown'

/**
 * Build the browser half in DSH's lazy-CJS module format. The generated file
 * registers one factory with the page's `__ModuleLoader__`; the injected
 * `require` resolves `react` from the host's baseline module table.
 */
export default defineConfig({
  entry: { client: 'src/client/index.js' },
  format: ['cjs'],
  platform: 'browser',
  target: 'es2022',
  dts: false,
  clean: false,
  outDir: 'lib',
  outExtensions: () => ({ js: '.js' }),
  deps: { neverBundle: [/^react(\/.*)?$/] },
  banner: `window.__ModuleLoader__.load({ id: 'dsh-industry-research', factory(require) {\nconst module = { exports: {} };\nconst exports = module.exports;\n`,
  footer: `\nreturn module.exports;\n} });\n`,
})
