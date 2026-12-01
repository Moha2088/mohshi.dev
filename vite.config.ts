/// <reference types="vite/client" />
import { existsSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
  plugins: [
    tailwindcss(),
    react(),
    cloudflare({
      viteEnvironment: { name: 'worker' },
    }),
    {
      name: 'wrangler-source-config',
      closeBundle() {
        const redirectPath = fileURLToPath(new URL('./.wrangler/deploy/config.json', import.meta.url))
        if (existsSync(redirectPath)) rmSync(redirectPath)
      },
    },
  ],
  environments: {
    worker: {
      build: {
        sourcemap: true,
      },
    },
  },
})
