import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3020,
    open: true
  },
  optimizeDeps: {
    exclude: ['@tensorflow/tfjs-backend-webgpu']
  },
  build: {
    rollupOptions: {
      external: ['@tensorflow/tfjs-backend-webgpu']
    }
  }
})
