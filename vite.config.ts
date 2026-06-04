/* eslint-disable @typescript-eslint/no-explicit-any */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import Sitemap from 'vite-plugin-sitemap'

export default defineConfig({
  plugins: [
    react(),
    // Cast options to any to satisfy TypeScript when plugin types differ
    Sitemap({
      hostname: 'https://bbaitechsolutions.com',
      // Add all your routes here
      routes: [
        '/',
        '/about',
        '/solutions',
        '/services',
        '/industries',
        '/training',
        '/blog',
        '/contact',
        '/request-demo',
        '/taiwo-bright-ajayi',
        '/hackathon-2026',
      ],
      outDir: 'dist',
    } as any),
  ],
})