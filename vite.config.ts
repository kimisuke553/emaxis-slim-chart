import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // 開発時だけ、/api/nav?fund=253266 を取得元の CSV に中継する。
      // 本番では api/nav.ts（Vercel Functions）が同じ役割をする
      '/api/nav': {
        target: 'https://www.am.mufg.jp',
        changeOrigin: true,
        rewrite: (path) => {
          const fundCode = new URL(path, 'http://localhost').searchParams.get(
            'fund',
          )
          return `/fund_file/setteirai/${fundCode}.csv`
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
