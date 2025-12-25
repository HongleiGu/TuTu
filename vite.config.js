import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages deployment configuration
export default defineConfig({
  plugins: [react()],
  base: './',  // 使用相对路径，适用于任何部署环境
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  }
})
