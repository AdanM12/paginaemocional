import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // puedes dejarlo o quitarlo
    open: true, // opcional, abre el navegador al iniciar
    fs: {
      allow: ['..'],
    }
  },
})
