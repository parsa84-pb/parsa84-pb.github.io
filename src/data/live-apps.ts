import type { Locale } from './content';
import { withBase } from './site-config';

export interface LiveApp {
  id: string;
  liveUrl: string;
  domainLabel: string;
  repoUrl?: string;
  caseStudySlug?: string;
  screenshotPath: string;
  stack: string[];
  en: {
    title: string;
    subtitle: string;
    description: string;
    badge: string;
    alt: string;
  };
  fa: {
    title: string;
    subtitle: string;
    description: string;
    badge: string;
    alt: string;
  };
}

export const LIVE_APPS: LiveApp[] = [
  {
    id: 'pharmacy-ecommerce',
    liveUrl: 'https://pharmacy-ecommerce-frontend.onrender.com/',
    domainLabel: 'pharmacy-ecommerce-frontend.onrender.com',
    screenshotPath: withBase('/images/projects/pharmacy-ecommerce.webp'),
    stack: ['Django', 'React', 'Next.js', 'Neon Postgres', 'Object Storage', 'Render'],
    en: {
      title: 'SalamatYar Pharmacy E-Commerce',
      subtitle: 'Full-Stack Storefront & Inventory Platform',
      description:
        'Online pharmacy storefront with guided health product discovery, multi-criteria filtering, cart and checkout flows, and media storage powered by Django, React, and Neon.',
      badge: 'E-Commerce',
      alt: 'Screenshot of SalamatYar online pharmacy storefront showing Persian header, search bar, and illustrated hero banner',
    },
    fa: {
      title: 'فروشگاه آنلاین داروخانه سلامت‌یار',
      subtitle: 'پلتفرم تمام‌استک فروشگاه و مدیریت محصولات',
      description:
        'فروشگاه اینترنتی محصولات سلامت و داروخانه با جست‌وجو، فیلتر چندلایه، سبد خرید و ذخیره‌سازی رسانه که با Django، React، Neon Postgres و Object Storage پیاده‌سازی شده است.',
      badge: 'فروشگاه اینترنتی',
      alt: 'پیش‌نمایش وب‌سایت داروخانه آنلاین سلامت‌یار شامل نوار جست‌وجو، دسته‌بندی‌ها و بنر اصلی',
    },
  },
  {
    id: 'emc-platform',
    liveUrl: 'https://emc-frontend.netlify.app/',
    domainLabel: 'emc-frontend.netlify.app',
    screenshotPath: withBase('/images/projects/emc-platform.webp'),
    stack: ['Django REST', 'React', 'Vite', 'Render', 'Netlify'],
    en: {
      title: 'AUT EMC Testing Center',
      subtitle: 'Laboratory Services & Request Portal',
      description:
        'Bilingual web platform for Amirkabir University’s Electromagnetic Compatibility lab, enabling clients to browse standards, submit EMC/EMI test requests, and track final reports.',
      badge: 'Lab Portal',
      alt: 'Screenshot of AUT EMC Testing Center web portal showing service overview, testing metrics, and bilingual navigation',
    },
    fa: {
      title: 'پورتال مرکز آزمون EMC امیرکبیر',
      subtitle: 'سامانه خدمات آزمایشگاهی و ثبت درخواست',
      description:
        'سامانه دوزبانه برای آزمایشگاه مرجع سازگاری الکترومغناطیسی دانشگاه امیرکبیر جهت معرفی استانداردها، ثبت آنلاین درخواست آزمون EMC/EMI و پیگیری گزارش نهایی.',
      badge: 'سامانه آزمایشگاهی',
      alt: 'پیش‌نمایش پورتال مرکز آزمون EMC دانشگاه صنعتی امیرکبیر',
    },
  },
  {
    id: 'web-classification',
    liveUrl: 'https://webclassification.netlify.app/',
    domainLabel: 'webclassification.netlify.app',
    repoUrl: 'https://github.com/parsa84-pb/multimodal-ai-classifier',
    caseStudySlug: 'multimodal-ai-classifier',
    screenshotPath: withBase('/images/projects/web-classification.webp'),
    stack: ['PyTorch', 'Django REST', 'HF Spaces', 'Neon Postgres', 'React', 'Ant Design'],
    en: {
      title: 'VisionEnsemble AI Classifier',
      subtitle: 'Multimodal Image & Video Inference App',
      description:
        'Live 3-model PyTorch soft-voting ensemble (ResNet50, EfficientNet-B0, MobileNet-V3) on Hugging Face Spaces with Django REST, Neon Postgres, and Neon Object Storage WebP thumbnails.',
      badge: 'Live AI App',
      alt: 'Screenshot of VisionEnsemble AI web app displaying soft-voting ensemble prediction results for Espresso Cup across ResNet50, EfficientNet-B0, and MobileNet-V3',
    },
    fa: {
      title: 'طبقه‌بند هوشمند VisionEnsemble AI',
      subtitle: 'اپلیکیشن استنتاج تصویر و فریم ویدیو',
      description:
        'سرویس آنلاین با Ensemble سه‌گانه PyTorch (ResNet50، EfficientNet-B0 و MobileNet-V3) روی Hugging Face Spaces که با بک‌اند Django REST، دیتابیس Neon و رابط React + Ant Design پیاده‌سازی شده است.',
      badge: 'اپلیکیشن هوش مصنوعی',
      alt: 'پیش‌نمایش اپلیکیشن VisionEnsemble AI در حال نمایش نتیجه پیش‌بینی ترکیب سه مدل برای تصویر Espresso',
    },
  },
  {
    id: 'portfolio-site',
    liveUrl: 'https://parsa84-pb.github.io/',
    domainLabel: 'parsa84-pb.github.io',
    repoUrl: 'https://github.com/parsa84-pb/parsa84-pb.github.io',
    screenshotPath: withBase('/images/projects/portfolio-preview.webp'),
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'GitHub Actions'],
    en: {
      title: 'Bilingual Engineering Portfolio',
      subtitle: 'Static Astro SSG & Automated GitHub Sync',
      description:
        'Fast bilingual (EN/FA) personal site with native RTL layout, light and dark themes, keyboard command palette, and daily GitHub repository synchronization via GitHub Actions.',
      badge: 'This Site',
      alt: 'Screenshot of Parsa Bishe bilingual engineering portfolio built with Astro and Tailwind CSS',
    },
    fa: {
      title: 'پورتفولیوی مهندسی دوزبانه',
      subtitle: 'ساخته‌شده با Astro و همگام‌سازی خودکار',
      description:
        'وب‌سایت شخصی دوزبانه (انگلیسی و فارسی) با چیدمان استاندارد RTL، تم روشن و تیره، پالت دستورات و همگام‌سازی خودکار مخازن گیت‌هاب از طریق GitHub Actions پیاده‌سازی شده است.',
      badge: 'همین وب‌سایت',
      alt: 'پیش‌نمایش نسخه بازطراحی‌شده وب‌سایت شخصی پارسا بیشه',
    },
  },
];

export function getLiveAppContent(app: LiveApp, locale: Locale) {
  return app[locale];
}
