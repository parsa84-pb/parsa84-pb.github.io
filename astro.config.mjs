import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
export const SITE_URL = 'https://parsa84-pb.github.io';
export const BASE_PATH =
  process.env.SITE_BASE_PATH ??
  (repoName === 'parsa84-pb.github.io' ? '' : repoName ? `/${repoName}` : '');

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          fa: 'fa',
        },
      },
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (pathname.includes('404')) return false;
        if (pathname === `${BASE_PATH}/en/` || pathname === '/en/') return false;
        return true;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
