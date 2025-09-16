import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Basic Vite config. Additional PWA plugin optional; manual SW used instead.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: true
  },
  server: {
    port: 5173,
    open: true
  },
  test: {
    environment: 'jsdom',
    setupFiles: './vitest.setup.js',
    globals: true
  }
});
