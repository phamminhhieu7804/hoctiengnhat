import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        name: 'Minna N5 — Học Tiếng Nhật Toàn Diện 25 Bài',
        short_name: 'Minna N5',
        description:
          'PWA học 896 từ vựng Minna no Nihongo Bài 0–25, 220 Kanji cốt lõi (516 từ điển), 147 mẫu ngữ pháp, Kaiwa, nghe & gõ và 53 đề kiểm tra N5.',
        theme_color: '#6A57F2',
        background_color: '#F4F2EE',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        lang: 'vi',
        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          },
          {
            src: '/icons/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml'
          }
        ]
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 }
            }
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] }
            }
          },
          {
            urlPattern: /\/api\/tts\?q=.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'japanese-tts-mp3-v1',
              expiration: { maxEntries: 1500, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] }
            }
          }
        ]
      }
    })
  ],
  server: {
    proxy: {
      '/api/tts': {
        target: 'https://translate.googleapis.com',
        changeOrigin: true,
        rewrite: (p) => `/translate_tts?ie=UTF-8&client=gtx&tl=ja&${p.split('?')[1] ?? ''}`
      }
    }
  },
  preview: {
    proxy: {
      '/api/tts': {
        target: 'https://translate.googleapis.com',
        changeOrigin: true,
        rewrite: (p) => `/translate_tts?ie=UTF-8&client=gtx&tl=ja&${p.split('?')[1] ?? ''}`
      }
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          if (id.includes('grammar-wb-')) return 'data-grammar-wb';
          if (id.includes('kanji-wb-')) return 'data-kanji-wb';
          if (id.includes('src/data/exams')) return 'data-exams';
          if (id.includes('src/data/kanji')) return 'data-kanji';
          if (id.includes('src/data/reading')) return 'data-reading';
          if (id.includes('src/data/kaiwa')) return 'data-kaiwa';
          if (id.includes('src/data/guides') || id.includes('src/data/grammar')) return 'data-grammar';
          if (id.includes('src/data/vocab') || id.includes('src/data/sentences')) return 'data-vocab';
          return undefined;
        }
      }
    }
  }
});
