import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rolldownOptions: {
      input: { tour: 'index.html', defter: 'defter/index.html' }
    }
  }
})
