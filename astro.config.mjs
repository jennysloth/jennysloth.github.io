import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jennysloth.com',
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  redirects: {
    '/posts/': '/writing/',
    '/posts/2025/HelloWorld/': '/writing/hello-world/',
    '/posts/2025/September/': '/writing/',
    '/posts/2025/October/': '/writing/',
    '/cv/': '/resume/',
    '/courses/': '/notes/coursework_fall2026/',
    '/teachings/coursework/': '/notes/coursework_fall2026/',
    '/projects/portfolio-website/': '/projects/academic-portfolio-website/',
  },
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
