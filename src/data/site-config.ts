const rawBase = import.meta.env.BASE_URL || '/';
export const BASE_PATH = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

export function withBase(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export const SITE_CONFIG = {
  siteUrl: 'https://parsa84-pb.github.io',
  basePath: BASE_PATH,
  githubUsername: 'parsa84-pb',
  githubUrl: 'https://github.com/parsa84-pb',
  githubAvatarUrl: 'https://github.com/parsa84-pb.png',
  telegramUrl: 'https://t.me/parsaPB84',
  telegramHandle: '@parsaPB84',
  email: 'parsaPB.84@gmail.com',
  portraitPath: withBase('/images/portrait.webp'),
  portraitOgPath: withBase('/images/portrait.jpg'),
  ogEnPath: withBase('/og-en.png'),
  ogFaPath: withBase('/og-fa.png'),
  googleSiteVerification: '' as string,
  resumePath: withBase('/resume/parsa-bishe-fa.pdf'),
  showResumeDownload: true,
  social: {
    github: 'https://github.com/parsa84-pb',
    telegram: 'https://t.me/parsaPB84',
    linkedin: null as string | null,
  },
  organizations: {
    farazUrl: 'https://farazcomm.com/',
    autUrl: 'https://ee.aut.ac.ir/',
  },
} as const;
