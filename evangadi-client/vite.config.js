import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
// rmdir /s /q node_modules .vite-temp
// npm cache clean --force
// npm install
// npm run dev
// rmdir /s /q node_modules .vite-temp
// del package-lock.json
// npm cache clean --force
// npm install
// npm dedupe
