import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    react: 'src/adapters/react/index.ts',
    headless: 'src/headless/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: {
    entry: {
      index: 'src/index.ts',
      react: 'src/adapters/react/index.ts',
      headless: 'src/headless/index.ts',
    },
  },
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: true,
  dtsMinify: true,
  target: 'es2019',
  platform: 'browser',
  treeshake: {
    moduleSideEffects: false,
    propertyReadSideEffects: false,
    tryCatchDeoptimization: false,
  },
  external: ['react', 'react-dom'],
  replaceNodeEnv: true,
  noExternal: [],
  banner: {
    js: '/* eslint-disable */',
  },
})
