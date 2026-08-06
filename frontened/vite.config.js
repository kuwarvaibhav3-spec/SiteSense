import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev
export default defineConfig({
  plugins: [react()],
  server: {
    //  EXACT FIX: Restores standard modern plugin and forces IPv4 binding safely
    host: '127.0.0.1',
    port: 5173
  }
})
