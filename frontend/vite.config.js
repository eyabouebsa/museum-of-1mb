import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    // On indique à Vite de mettre le build dans le dossier backend
    outDir: '../backend/dist',
    emptyOutDir: true, // Nettoie le dossier avant de rebuild
    target: 'es2020',
    minify: 'esbuild',
    sourcemap: false,
    cssMinify: true,
    assetsInlineLimit: 4096,
  },
  server: {
    port: 5173,
    strictPort: true,
  },
})