import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANT: Replace 'tic_tac_toe' with your EXACT repository name from GitHub
  // If your repo is named "my-game", this should be base: "/my-game/"
  base: "/tic_tac_toe/", 
})