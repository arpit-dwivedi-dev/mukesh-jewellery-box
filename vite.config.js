import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`          -> normal production build in dist/ (deploy this)
// `npm run build:single`   -> one self-contained HTML file in dist-single/ (for previews)
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  define: { __HASH_ROUTER__: JSON.stringify(mode === 'single') },
  // On GitHub Pages the site lives under /<repo-name>/ — the deploy workflow sets BASE_PATH.
  base: mode === 'single' ? './' : process.env.BASE_PATH || '/',
  build: mode === 'single'
    ? { outDir: 'dist-single', assetsInlineLimit: 100_000_000 }
    : { outDir: 'dist' },
}))
