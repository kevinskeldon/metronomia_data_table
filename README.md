# React + TypeScript + Vite

Run as a standard React application

```
npm install
npm run dev
```

Proxy config setup within vite.config.ts to allow fetch request to API service
```
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})
```