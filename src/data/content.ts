export type Locale = 'en' | 'fa';

export interface ExperienceItem {
  role: string;
  organization: string;
  orgUrl?: string;
  period: string;
  location: string;
  badge: string;
  points: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  highlights: string[];
}

export interface SkillGroup {
  domain: string;
  items: {
    tool: string;
    evidence: string;
  }[];
}

export interface LocalizedSiteContent {
  seo: {
    title: string;
    description: string;
    ogLocale: string;
    ogImageAlt: string;
    jobTitle: string;
  };
  nav: {
    brand: string;
    brandSub: string;
    liveWork: string;
    projects: string;
    experience: string;
    repos: string;
    skills: string;
    about: string;
    contact: string;
    langSwitchLabel: string;
    themeToggleLabel: string;
    commandPaletteLabel: string;
  };
  hero: {
    kicker: string;
    name: string;
    headline: string;
    intro: string;
    pills: string[];
    ctaLiveWork: string;
    ctaGithub: string;
    ctaTelegram: string;
    ctaResume: string;
    portraitAlt: string;
  };
  sections: {
    liveWorkTitle: string;
    liveWorkSub: string;
    liveDemoBtn: string;
    sourceCodeBtn: string;
    caseStudyLink: string;
    caseStudiesTitle: string;
    caseStudiesSub: string;
    viewCaseStudy: string;
    viewRepo: string;
    experienceTitle: string;
    experienceSub: string;
    educationTitle: string;
    languagesTitle: string;
    reposTitle: string;
    reposSub: string;
    reposSearchPlaceholder: string;
    reposAllLanguages: string;
    reposSortLabel: string;
    reposSortUpdated: string;
    reposSortStars: string;
    reposSortAlpha: string;
    reposSyncBtn: string;
    reposSyncing: string;
    reposSyncedPrefix: string;
    reposEmpty: string;
    skillsTitle: string;
    skillsSub: string;
    aboutTitle: string;
    aboutSub: string;
    contactTitle: string;
    contactSub: string;
    copyEmail: string;
    copiedToast: string;
  };
  curatedRepoDescriptions: Record<string, string>;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  aboutParagraph: string;
  contact: {
    emailLabel: string;
    telegramLabel: string;
    telegramCta: string;
    githubLabel: string;
    locationValue: string;
    locationLabel: string;
    availability: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    hint: string;
    shortcutsTitle: string;
    groups: {
      navigation: string;
      projects: string;
      actions: string;
    };
  };
  footer: {
    builtWith: string;
    shortcutsHint: string;
  };
}

export const SITE_CONTENT: Record<Locale, LocalizedSiteContent> = {
  en: {
    seo: {
      title: 'Parsa Bishe — Software Engineer, AI & Full-Stack (AUT)',
      description:
        'Parsa Bishe — Software Engineer & Electrical Engineering student at Amirkabir University (AUT). Building full-stack apps (Django, React), PyTorch AI & VHDL.',
      ogLocale: 'en_US',
      ogImageAlt: 'Parsa Bishe — Software Engineer and Electrical Engineering student at Amirkabir University of Technology',
      jobTitle: 'Software Engineer & Electrical Engineering Student',
    },
    nav: {
      brand: 'Parsa Bishe',
      brandSub: 'parsa84-pb',
      liveWork: 'Live Apps',
      projects: 'Projects',
      experience: 'Experience',
      repos: 'Open Source',
      skills: 'Skills',
      about: 'About',
      contact: 'Contact',
      langSwitchLabel: 'فا',
      themeToggleLabel: 'Toggle color theme',
      commandPaletteLabel: 'Command palette',
    },
    hero: {
      kicker: 'Open to software & AI engineering roles',
      name: 'Parsa Bishe',
      headline: 'Software Engineer & Electrical Engineering Student at AUT.',
      intro:
        'I build and ship full-stack web applications with Django and React, train and deploy deep learning systems in PyTorch, and work down to C++, VHDL, and AVR hardware.',
      pills: [
        'AUT Electrical Engineering · GPA 17.9/20',
        'Software Specialist @ Faraz Comm',
        'Full-Stack · PyTorch · Systems',
      ],
      ctaLiveWork: 'Live Projects',
      ctaGithub: 'GitHub',
      ctaTelegram: 'Telegram',
      ctaResume: 'Resume PDF',
      portraitAlt: 'Parsa Bishe at Naqsh-e Jahan Square, Isfahan',
    },
    sections: {
      liveWorkTitle: 'Live Web Applications',
      liveWorkSub:
        'Production and deployed web apps—running across Django, React, PyTorch, Hugging Face Spaces, Neon, Render, and Netlify.',
      liveDemoBtn: 'Live Demo',
      sourceCodeBtn: 'Source Code',
      caseStudyLink: 'Case Study',
      caseStudiesTitle: 'Featured Engineering & AI Projects',
      caseStudiesSub:
        'Technical deep dives with benchmarks, architecture breakdowns, and hardware designs.',
      viewCaseStudy: 'Read Case Study',
      viewRepo: 'Source on GitHub',
      experienceTitle: 'Experience, Research & Education',
      experienceSub:
        'Industry engineering at Faraz Communications, undergraduate AI research, and academics at Tehran Polytechnic.',
      educationTitle: 'Education',
      languagesTitle: 'GitHub Codebase Mix',
      reposTitle: 'Curated Open Source',
      reposSub:
        'Active repositories synced from GitHub and updated daily via GitHub Actions. Filter by language or refresh live.',
      reposSearchPlaceholder: 'Search repositories or languages...',
      reposAllLanguages: 'All',
      reposSortLabel: 'Sort',
      reposSortUpdated: 'Recently Updated',
      reposSortStars: 'Most Stars',
      reposSortAlpha: 'A–Z',
      reposSyncBtn: 'Sync live',
      reposSyncing: 'Syncing...',
      reposSyncedPrefix: 'Synced:',
      reposEmpty: 'No repositories match the current filter.',
      skillsTitle: 'Tech Stack',
      skillsSub: 'Tools and technologies used in shipped applications, research, and hardware labs.',
      aboutTitle: 'About',
      aboutSub: 'Background and focus areas.',
      contactTitle: 'Contact',
      contactSub: 'Reach out via email, Telegram, or GitHub for engineering work and research collaborations.',
      copyEmail: 'Copy email',
      copiedToast: 'Email copied to clipboard',
    },
    curatedRepoDescriptions: {
      'parsa84-pb.github.io':
        'Bilingual (EN/FA) personal engineering portfolio built with Astro, TypeScript, Tailwind CSS, and GitHub Actions.',
      'classification-front':
        'React + Vite + Ant Design frontend workspace for the multimodal PyTorch ensemble classifier.',
      'Fashion-MNIST-MLP_ResNet-Evolution':
        'PyTorch benchmark comparing MLPs against Pre-Activation ResNet + SE attention and channel pruning on Fashion-MNIST.',
      'avr-parallel-led-controller':
        'Dual-architecture parallel LED controller for ATmega32 with fixed-tick and event-driven Idle sleep scheduling.',
    },
    experience: [
      {
        role: 'Software Specialist (Co-op)',
        organization: 'Faraz Communications',
        orgUrl: 'https://farazcomm.com/',
        period: 'Aug 2026 – Present',
        location: 'Tehran',
        badge: 'Industry',
        points: [
          'Cross-platform software testing and reliability validation across Windows and Linux.',
          'GPU and latency benchmarking to pinpoint rendering and compute bottlenecks under load.',
          'Static analysis evaluation and technical validation for offline mapping systems (MapLibre) and real-time spectrum/spectrogram apps.',
        ],
        tags: ['Windows & Linux', 'GPU & Latency Profiling', 'MapLibre', 'Spectrum Visualization', 'Static Analysis'],
      },
      {
        role: 'Undergraduate Researcher',
        organization: 'Amirkabir University of Technology (with Dr. Sharifian)',
        orgUrl: 'https://ee.aut.ac.ir/',
        period: '2026 – Present',
        location: 'Tehran',
        badge: 'Research',
        points: [
          'Working on multimodal fusion architectures, monocular depth estimation, and federated learning.',
          'Building reproducible PyTorch training pipelines, ablation setups, and out-of-distribution robustness evaluations.',
        ],
        tags: ['Multimodal Fusion', 'Depth Estimation', 'Federated Learning', 'PyTorch'],
      },
    ],
    education: [
      {
        degree: 'B.Sc. in Electrical Engineering — Electronics',
        institution: 'Amirkabir University of Technology (Tehran Polytechnic)',
        period: 'Oct 2023 – Present',
        gpa: 'GPA: 17.9 / 20',
        highlights: [
          'Logic Circuits: 20/20 · Computer Architecture: 20/20 · Electronics II: 20/20',
          'Intro to Programming: 19.53/20 · Electronics I: 18.5/20',
          'Labs and coursework covering VHDL digital design, ATmega32 C/Assembly, 90nm CMOS HSPICE simulation, and Altium PCB design.',
        ],
      },
      {
        degree: 'High School Diploma — Mathematics & Physics',
        institution: 'Shahid Soltani 3 High School (NODET / SAMPAD), Karaj',
        period: '2020 – 2023',
        gpa: 'GPA: 19.51 / 20',
        highlights: ['National Organization for Development of Exceptional Talents (SAMPAD).'],
      },
    ],
    skills: [
      {
        domain: 'Full-Stack Web',
        items: [
          {
            tool: 'Django & Django REST Framework',
            evidence: 'Production APIs, auth flows, Neon Postgres & S3 object storage integration across SalamatYar, EMC, and VisionEnsemble.',
          },
          {
            tool: 'React, Next.js, TypeScript & Astro',
            evidence: 'Interactive frontends with Vite and Ant Design, plus static bilingual Astro + Tailwind sites.',
          },
        ],
      },
      {
        domain: 'AI & Deep Learning',
        items: [
          {
            tool: 'PyTorch & Torchvision',
            evidence: 'Soft-voting ensembles (ResNet50/EffNet-B0/MobileNet-V3), Pre-Act ResNet + SE, and LSTM/GRU text models.',
          },
          {
            tool: 'Vision & Evaluation',
            evidence: 'YOLOv8 face detection, channel correlation pruning, OOD benchmarks, and Hugging Face Spaces inference.',
          },
        ],
      },
      {
        domain: 'Systems & Performance',
        items: [
          {
            tool: 'C / C++ & CMake',
            evidence: 'Systems programming, cross-platform builds, and runtime profiling across Linux and Windows.',
          },
          {
            tool: 'Benchmarking & Visualization',
            evidence: 'GPU/latency diagnostics, MapLibre offline mapping, and real-time spectrogram tooling at Faraz Comm.',
          },
        ],
      },
      {
        domain: 'Hardware & Embedded',
        items: [
          {
            tool: 'VHDL (Xilinx ISE / ISim)',
            evidence: 'Synthesizable 32-bit IEEE-754 FPU (Adder, Multiplier, Divider) and Hamming error-correction logic.',
          },
          {
            tool: 'AVR (ATmega32), HSPICE & Altium',
            evidence: 'Bare-metal C/Assembly scheduling with Idle sleep modes, 90nm CMOS Op-Amp simulation, and PCB layout.',
          },
        ],
      },
      {
        domain: 'Infrastructure & Tooling',
        items: [
          {
            tool: 'Linux, Docker, Neon & GitHub Actions',
            evidence: 'Containerized ML services, Neon Postgres + Object Storage, Render/Netlify deployments, and CI automation.',
          },
          {
            tool: 'Python Tooling',
            evidence: 'Image processing pipelines (Pillow), Telegram bots (aiogram), and headless browser automation.',
          },
        ],
      },
    ],
    aboutParagraph:
      'I study Electrical Engineering (Electronics) at Amirkabir University of Technology while working as a Software Specialist at Faraz Communications. Most of my time goes into building end-to-end web products with Django and React, training and deploying PyTorch models, and profiling cross-platform graphics and compute workloads—backed by a solid foundation in digital hardware (VHDL, AVR) that keeps software abstractions grounded.',
    contact: {
      emailLabel: 'Email',
      telegramLabel: 'Telegram',
      telegramCta: 'Message on Telegram',
      githubLabel: 'GitHub',
      locationValue: 'Tehran / Karaj, Iran',
      locationLabel: 'Location',
      availability: 'Open to software engineering, full-stack, and applied AI collaborations.',
    },
    commandPalette: {
      placeholder: 'Search sections, projects, or actions...',
      empty: 'No matching results.',
      hint: '↑↓ to move · Enter to open · Esc to close',
      shortcutsTitle: 'Keyboard Shortcuts',
      groups: {
        navigation: 'Sections',
        projects: 'Projects',
        actions: 'Actions',
      },
    },
    footer: {
      builtWith: 'Built with Astro & Tailwind CSS · Daily GitHub Actions sync',
      shortcutsHint: '? for shortcuts · Ctrl+K to search',
    },
  },
  fa: {
    seo: {
      title: 'پارسا بیشه — توسعه‌دهنده نرم‌افزار و هوش مصنوعی | امیرکبیر',
      description:
        'پارسا بیشه؛ توسعه‌دهنده نرم‌افزار و دانشجوی مهندسی برق دانشگاه صنعتی امیرکبیر. توسعه وب تمام‌استک (Django و React)، سیستم‌های هوش مصنوعی PyTorch و طراحی VHDL.',
      ogLocale: 'fa_IR',
      ogImageAlt: 'پارسا بیشه — توسعه‌دهنده نرم‌افزار، هوش مصنوعی و مهندسی برق دانشگاه صنعتی امیرکبیر',
      jobTitle: 'توسعه‌دهنده نرم‌افزار و دانشجوی مهندسی برق',
    },
    nav: {
      brand: 'پارسا بیشه',
      brandSub: 'parsa84-pb',
      liveWork: 'محصولات زنده',
      projects: 'پروژه‌ها',
      experience: 'سوابق',
      repos: 'گیت‌هاب',
      skills: 'مهارت‌ها',
      about: 'درباره من',
      contact: 'تماس',
      langSwitchLabel: 'EN',
      themeToggleLabel: 'تغییر تم روشن/تیره',
      commandPaletteLabel: 'جست‌وجوی سریع',
    },
    hero: {
      kicker: 'آماده همکاری در پروژه‌های نرم‌افزاری و هوش مصنوعی',
      name: 'پارسا بیشه',
      headline: 'مهندس نرم‌افزار و دانشجوی مهندسی برق دانشگاه صنعتی امیرکبیر.',
      intro:
        'اپلیکیشن‌های وب Full-Stack را با Django و React می‌سازم و دیپلوی می‌کنم، مدل‌های یادگیری عمیق را در PyTorch پیاده‌سازی می‌کنم و در پروژه‌های سطح پایین با C++، VHDL و میکروکنترلر AVR کار می‌کنم.',
      pills: [
        'مهندسی برق امیرکبیر · معدل ۱۷٫۹ از ۲۰',
        'کارشناس نرم‌افزار در فراز ارتباطات',
        'Full-Stack · PyTorch · سیستم‌ها',
      ],
      ctaLiveWork: 'پروژه‌های زنده',
      ctaGithub: 'گیت‌هاب',
      ctaTelegram: 'تلگرام',
      ctaResume: 'رزومه PDF',
      portraitAlt: 'پارسا بیشه در میدان نقش جهان اصفهان',
    },
    sections: {
      liveWorkTitle: 'اپلیکیشن‌ها و محصولات وب زنده',
      liveWorkSub:
        'پروژه‌های واقعی و مستقرشده روی سرویس‌های ابری با Django، React، PyTorch، Hugging Face Spaces، Neon، Render و Netlify که به‌صورت آنلاین در دسترس هستند.',
      liveDemoBtn: 'مشاهده آنلاین',
      sourceCodeBtn: 'سورس کد',
      caseStudyLink: 'بررسی فنی',
      caseStudiesTitle: 'پروژه‌های منتخب مهندسی و هوش مصنوعی',
      caseStudiesSub:
        'گزارش‌های فنی شامل بنچمارک‌ها، جزئیات معماری و طراحی سخت‌افزار.',
      viewCaseStudy: 'مشاهده جزئیات پروژه',
      viewRepo: 'کد در گیت‌هاب',
      experienceTitle: 'تجربه کاری، پژوهش و تحصیلات',
      experienceSub:
        'فعالیت صنعتی در فراز ارتباطات، پژوهش دانشگاهی و مسیر تحصیلی در پلی‌تکنیک تهران.',
      educationTitle: 'تحصیلات',
      languagesTitle: 'توزیع زبان‌ها در گیت‌هاب',
      reposTitle: 'مخازن منتخب گیت‌هاب',
      reposSub:
        'فهرست مخازن فعال با همگام‌سازی روزانه از طریق GitHub Actions. امکان فیلتر بر اساس زبان و به‌روزرسانی زنده وجود دارد.',
      reposSearchPlaceholder: 'جست‌وجو در نام مخزن یا زبان...',
      reposAllLanguages: 'همه',
      reposSortLabel: 'مرتب‌سازی',
      reposSortUpdated: 'به‌روزترین',
      reposSortStars: 'بیشترین ستاره',
      reposSortAlpha: 'الفبایی',
      reposSyncBtn: 'همگام‌سازی زنده',
      reposSyncing: 'در حال دریافت...',
      reposSyncedPrefix: 'به‌روزرسانی:',
      reposEmpty: 'مخزنی با این فیلتر پیدا نشد.',
      skillsTitle: 'استک فنی و ابزارها',
      skillsSub: 'ابزارها و فناوری‌هایی که در محصولات مستقرشده، پژوهش و پروژه‌های آزمایشگاهی استفاده کرده‌ام.',
      aboutTitle: 'درباره من',
      aboutSub: 'مسیر و تمرکز فنی.',
      contactTitle: 'راه‌های ارتباطی',
      contactSub: 'برای همکاری در پروژه‌های نرم‌افزاری، توسعه محصول یا کار پژوهشی می‌توانید از طریق ایمیل، تلگرام یا گیت‌هاب پیام بدهید.',
      copyEmail: 'کپی ایمیل',
      copiedToast: 'ایمیل در حافظه کپی شد',
    },
    curatedRepoDescriptions: {
      'parsa84-pb.github.io':
        'پورتفولیوی دوزبانه (فارسی/انگلیسی) با Astro، TypeScript، Tailwind CSS و همگام‌سازی خودکار گیت‌هاب.',
      'classification-front':
        'رابط کاربری React + Vite + Ant Design برای اپلیکیشن طبقه‌بندی تصویر و ویدیوی VisionEnsemble AI.',
      'Fashion-MNIST-MLP_ResNet-Evolution':
        'بنچمارک PyTorch برای مقایسه MLP و Pre-Act ResNet + SE به همراه بررسی همبستگی و هرس کانال‌ها روی Fashion-MNIST.',
      'avr-parallel-led-controller':
        'کنترلر موازی LED برای میکروکنترلر ATmega32 با زمان‌بندی ثابت و رویدادمحور در حالت کم‌مصرف Idle.',
    },
    experience: [
      {
        role: 'کارشناس نرم‌افزار (همکاری هم‌زمان با تحصیل)',
        organization: 'فراز ارتباطات (Faraz Communications)',
        orgUrl: 'https://farazcomm.com/',
        period: 'مرداد ۱۴۰۵ تا اکنون',
        location: 'تهران',
        badge: 'صنعت',
        points: [
          'تست نرم‌افزار و ارزیابی پایداری روی ویندوز و لینوکس.',
          'اجرای Benchmark روی GPU و تاخیر (Latency) برای پیداکردن گلوگاه‌های پردازشی و رندرینگ.',
          'ارزیابی تحلیل استاتیک کد و تست فنی سامانه‌های نقشه آفلاین (MapLibre) و ابزارهای نمایش بلادرنگ طیف و اسپکتروگرام.',
        ],
        tags: ['ویندوز و لینوکس', 'Benchmark و GPU', 'MapLibre', 'طیف و اسپکتروگرام', 'تحلیل استاتیک'],
      },
      {
        role: 'پژوهشگر دوره کارشناسی',
        organization: 'دانشگاه صنعتی امیرکبیر (زیر نظر دکتر شریفیان)',
        orgUrl: 'https://ee.aut.ac.ir/',
        period: '۱۴۰۵ تا اکنون',
        location: 'تهران',
        badge: 'پژوهش',
        points: [
          'پژوهش در زمینه ترکیب داده‌های چندوجهی (Multimodal Fusion)، تخمین عمق (Depth Estimation) و یادگیری فدرال.',
          'پیاده‌سازی پایپ‌لاین‌های قابل بازتولید در PyTorch، مطالعات Ablation و بررسی پایداری مدل روی داده‌های OOD.',
        ],
        tags: ['Multimodal Fusion', 'Depth Estimation', 'Federated Learning', 'PyTorch'],
      },
    ],
    education: [
      {
        degree: 'کارشناسی مهندسی برق — الکترونیک',
        institution: 'دانشگاه صنعتی امیرکبیر (پلی‌تکنیک تهران)',
        period: 'مهر ۱۴۰۲ تا اکنون',
        gpa: 'معدل: ۱۷٫۹ از ۲۰',
        highlights: [
          'مدارهای منطقی: ۲۰ · معماری کامپیوتر: ۲۰ · الکترونیک ۲: ۲۰',
          'برنامه‌نویسی مقدماتی: ۱۹٫۵۳ · الکترونیک ۱: ۱۸٫۵',
          'آزمایشگاه و پروژه‌های عملی در طراحی دیجیتال VHDL، میکروکنترلر AVR با C و اسمبلی، شبیه‌سازی CMOS ۹۰nm در HSPICE و طراحی PCB با Altium.',
        ],
      },
      {
        degree: 'دیپلم ریاضی و فیزیک',
        institution: 'دبیرستان استعدادهای درخشان شهید سلطانی ۳، کرج',
        period: '۱۳۹۹ تا ۱۴۰۲',
        gpa: 'معدل: ۱۹٫۵۱ از ۲۰',
        highlights: ['سازمان ملی پرورش استعدادهای درخشان (سمپاد).'],
      },
    ],
    skills: [
      {
        domain: 'توسعه وب Full-Stack',
        items: [
          {
            tool: 'Django و Django REST Framework',
            evidence: 'طراحی APIهای عملیاتی، احراز هویت و اتصال به Neon Postgres و Object Storage در پروژه‌های سلامت‌یار، EMC و VisionEnsemble.',
          },
          {
            tool: 'React، Next.js، TypeScript و Astro',
            evidence: 'ساخت فرانت‌اندهای تعاملی با Vite و Ant Design و وب‌سایت‌های استاتیک دوزبانه با Astro و Tailwind.',
          },
        ],
      },
      {
        domain: 'هوش مصنوعی و یادگیری عمیق',
        items: [
          {
            tool: 'PyTorch و Torchvision',
            evidence: 'پیاده‌سازی Ensemble بینایی (ResNet50/EffNet-B0/MobileNet-V3)، مدل Pre-Act ResNet + SE و شبکه‌های LSTM/GRU.',
          },
          {
            tool: 'بینایی ماشین و ارزیابی مدل',
            evidence: 'تشخیص چهره بلادرنگ با YOLOv8، تحلیل همبستگی و هرس کانال‌ها، تست OOD و استقرار روی Hugging Face Spaces.',
          },
        ],
      },
      {
        domain: 'سیستم‌ها و کارایی',
        items: [
          {
            tool: 'C / C++ و CMake',
            evidence: 'برنامه‌نویسی سیستمی، بیلد چندپلتفرمی و پروفایلینگ اجرا در لینوکس و ویندوز.',
          },
          {
            tool: 'Benchmark و بصری‌سازی',
            evidence: 'تحلیل عملکرد GPU و تاخیر، کار با نقشه‌های آفلاین MapLibre و نمایشگرهای بلادرنگ طیف در فراز ارتباطات.',
          },
        ],
      },
      {
        domain: 'سخت‌افزار و سیستم‌های امبدد',
        items: [
          {
            tool: 'VHDL (Xilinx ISE / ISim)',
            evidence: 'طراحی واحد ممیز شناور ۳۲ بیتی IEEE-754 (جمع، ضرب، تقسیم) و مدار تشخیص/اصلاح خطای همینگ.',
          },
          {
            tool: 'AVR (ATmega32)، HSPICE و Altium',
            evidence: 'برنامه‌نویسی C/اسمبلی با مدیریت حالت خواب کم‌مصرف، شبیه‌سازی اپ‌امپ ۹۰nm و طراحی برد مدار چاپی.',
          },
        ],
      },
      {
        domain: 'زیرساخت و ابزارهای توسعه',
        items: [
          {
            tool: 'Linux، Docker، Neon و GitHub Actions',
            evidence: 'کانتینرسازی سرویس‌های مدل، دیتابیس و فضای ذخیره‌سازی ابری Neon، استقرار روی Render/Netlify و اتوماسیون CI.',
          },
          {
            tool: 'ابزارهای پایتون',
            evidence: 'پردازش تصویر با Pillow، ساخت ربات تلگرام (aiogram) و اتوماسیون مرورگر.',
          },
        ],
      },
    ],
    aboutParagraph:
      'دانشجوی مهندسی برق (الکترونیک) در دانشگاه صنعتی امیرکبیر هستم و به‌صورت هم‌زمان به‌عنوان کارشناس نرم‌افزار در فراز ارتباطات فعالیت می‌کنم. بخش اصلی کار من بین ساخت محصولات وب تمام‌استک با Django و React، پیاده‌سازی و استقرار مدل‌های PyTorch و تحلیل کارایی نرم‌افزارهای گرافیکی در ویندوز و لینوکس می‌گذرد و پیش‌زمینه سخت‌افزاری‌ام در VHDL و امبدد کمک می‌کند درک دقیقی از لایه‌های پایین‌تر سیستم داشته باشم.',
    contact: {
      emailLabel: 'ایمیل',
      telegramLabel: 'تلگرام',
      telegramCta: 'پیام در تلگرام',
      githubLabel: 'گیت‌هاب',
      locationValue: 'تهران / کرج',
      locationLabel: 'موقعیت',
      availability: 'آماده همکاری در پروژه‌های نرم‌افزاری، Full-Stack و هوش مصنوعی کاربردی.',
    },
    commandPalette: {
      placeholder: 'جست‌وجوی بخش‌ها، پروژه‌ها یا دستورات...',
      empty: 'نتیجه‌ای پیدا نشد.',
      hint: '↑↓ برای حرکت · Enter برای انتخاب · Esc برای بستن',
      shortcutsTitle: 'کلیدهای میان‌بر',
      groups: {
        navigation: 'بخش‌ها',
        projects: 'پروژه‌ها',
        actions: 'عملیات',
      },
    },
    footer: {
      builtWith: 'ساخته‌شده با Astro و Tailwind CSS · همگام‌سازی روزانه با GitHub Actions',
      shortcutsHint: 'کلید ? برای میان‌برها · Ctrl+K برای جست‌وجو',
    },
  },
};
