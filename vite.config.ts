
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // Garante que os caminhos dos arquivos funcionem em subpastas do GitHub
  build: {
    outDir: 'dist',
  },
});
