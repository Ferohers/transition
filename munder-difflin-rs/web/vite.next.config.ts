import { renameSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'rename-next-html-to-index',
      closeBundle() {
        const src = resolve('dist-next/next.html');
        const dst = resolve('dist-next/index.html');
        if (existsSync(src)) renameSync(src, dst);
      },
    },
  ],
  base: '/next/',
  build: {
    outDir: 'dist-next',
    emptyOutDir: true,
    rollupOptions: {
      input: 'next.html',
    },
  },
});
