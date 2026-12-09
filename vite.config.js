import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: ['index.html', 'ride-journal.html', 'gear-counter.html', 'terrain-dial.html', 'sonoran-survey.html', 'land-water.html', 'survey-sheet.html', 'survey-sheet-surface.html', 'copper-relief.html', 'can-am-film.html'],
    },
  },
});
