import path from 'node:path'
import { defineConfig } from 'vite'

import Pkg from './package.json' with { type: 'json' }

// The build runs twice:
// - `vite build`: the files that a bundler or Node.js loads (es, cjs). They
//   keep process.env.NODE_ENV, so that Redux Toolkit does its development
//   checks in a development build of the app.
// - `vite build --mode script`: the files that a page can load with a script
//   tag (umd, iife). A page has no `process`, so NODE_ENV is set here.
export default defineConfig(({ mode }) => {
  const script = 'script' === mode

  return {
    define: {
      PKG_VERSION: JSON.stringify(Pkg.version),
      ...(script ? { 'process.env.NODE_ENV': '"production"' } : {}),
    },
    build: {
      // The browsers that @seneca/browser supports.
      target: ['chrome88', 'edge88', 'firefox85', 'safari14.1'],
      sourcemap: true,
      emptyOutDir: !script,
      lib: {
        entry: path.resolve(import.meta.dirname, 'src/seneca-redux.ts'),
        name: 'SenecaRedux',
        formats: script ? ['umd', 'iife'] : ['es', 'cjs'],
        fileName: (format) => `seneca-redux.${format}.js`,
      },
      rolldownOptions: {
        external: ['react'],
        output: {
          globals: { react: 'React' },
          // Keep the strict mode of the source.
          strict: true,
          exports: 'named',
        },
      },
    },
  }
})
