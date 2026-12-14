import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` produces one self-contained dist/index.html
// that opens with a double-click, no server needed.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
})
