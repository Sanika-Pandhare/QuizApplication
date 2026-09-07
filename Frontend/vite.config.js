import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    proxy: {
      '/question': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        secure: false,
      },
      '/quiz': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        secure: false,
      },
      '/status': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
