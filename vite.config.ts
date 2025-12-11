import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // A configuração base: './' é CRUCIAL para hospedagens gratuitas e compartilhadas.
  // Ela instrui o build a usar caminhos relativos para os assets.
  base: '/sorteio-proz-2025/', 
})