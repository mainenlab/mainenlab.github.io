// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static site for mainenlab.org. Same stack as the lab's other Astro sites
// (Astro 6, Tailwind 4 through Vite), with no adapter: GitHub Pages serves dist/.
export default defineConfig({
  site: 'https://mainenlab.org',
  vite: { plugins: [tailwindcss()] },
});
