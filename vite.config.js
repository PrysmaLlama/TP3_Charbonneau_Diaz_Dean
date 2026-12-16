import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/TP3_Charbonneau_Diaz_Dean/',
  plugins: [react()],
})
