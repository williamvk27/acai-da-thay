import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Caminhos relativos: o site funciona em qualquer endereço
  // (ex.: https://usuario.github.io/acai-da-thay/ ou um domínio próprio).
  base: './',
})
