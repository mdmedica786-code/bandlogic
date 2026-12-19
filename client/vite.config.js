import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        // Only files with a hash in their name never change. With assetsDir '' the plugin assumes that of every file,
        // so index.html got no revision and returning visitors kept the old site.
        dontCacheBustURLsMatching: /-[\w-]{8}\.(js|css)$/,
        // Static pages (blog, founder, privacy, tools) must load from the server, not the app shell
        navigateFallbackDenylist: [/^\/(blog|pronounce|about|contact|privacy|terms|founder)(\/|$)/, /\.html($|\?)/],  // Workbox checks path + query: karte.html?dark=1 too
        // Not precached: the desktop-only 3D scene, and the pronunciation pages (600+ files, 26 MB)
        globIgnores: ['**/Scene3D-*.js', 'pron/**', 'aussprache.html', 'karte.html', '404.html'],
      },
      includeAssets: ['favicon.svg', 'bandlogic-logo.png'],
      manifest: {
        name: 'BandLogic — IELTS Coach',
        short_name: 'BandLogic',
        description: 'AI-powered IELTS Speaking, Writing, Reading and Listening coach.',
        theme_color: '#9333ea',
        background_color: '#0f172a',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  build: {
    assetsDir: '', // Output assets to root so Hostinger extraction doesn't break the app
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})
