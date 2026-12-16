import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{                  //this line was added
    open:true               //this line was added
  }                         //this line was added
})
