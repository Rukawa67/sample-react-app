import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // https://vitest.dev/config/
  test: {
    environment: 'jsdom',
    // The default pool fails on Windows when the drive letter in the working
    // directory is lowercase (c:\ instead of C:\).
    pool: 'vmThreads',
    setupFiles: './src/test/setup.js',
  },
})
