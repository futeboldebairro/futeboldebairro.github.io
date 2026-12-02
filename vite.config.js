import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { imagetools } from 'vite-imagetools'
import musicLibrary from './vite-plugins/music-library.js'

// https://vite.dev/config/
export default defineConfig({
  // imagetools makes the resized show photos (see src/apps/bairrolog/shows.js)
  plugins: [react(), tailwindcss(), musicLibrary(), imagetools()],
})
