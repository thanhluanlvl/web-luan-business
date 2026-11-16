import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Khung chat (Linh trả lời): chạy thử trên máy đi thẳng tới webhook n8n như api/chat.js trên Vercel
      '/api/chat': {
        target: 'https://n8nluan.suamayinanduong.com',
        changeOrigin: true,
        rewrite: () => '/webhook/94d9615e-2759-4eb4-bbf3-0b29e18d4cbc',
      },
    },
  },
})
