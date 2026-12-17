import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Keep deployment credentials out of the browser bundle.
  envPrefix: [],
  server: {
    host: "127.0.0.1",
  },
})
