import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'https://dev.kdixync-api.kdixfes.com',
        changeOrigin: true,
        secure: true
      }
    }
  }
})

