import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // keep three.js in its own long-cacheable chunk
        manualChunks: { three: ['three'] },
      },
    },
  },
})
