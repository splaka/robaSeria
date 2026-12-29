import { defineConfig } from 'astro/config';

export default defineConfig({
    site: 'https://seidibrescellose.it',
    // Mantiene gli indirizzi di sempre: /spot.html, /soggetti.html
    build: { format: 'file' },
    trailingSlash: 'never',
});
