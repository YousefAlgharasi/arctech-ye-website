/**
 * ============================================================================
 * ARC TECH — EDITABLE WEBSITE CONTENT & STRINGS (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit ANY text, service, project, team info, or contact link in this file.
 * Both English ('en') and Arabic ('ar') are supported side-by-side.
 *
 * Tips:
 * - Keep Arabic text natural; the app automatically applies dir="rtl" and
 *   letterSpacing: 0 when Arabic is active.
 * - To add a new Service or Project, copy an existing object in the array
 *   and change its id, title, description, and tags.
 * ============================================================================
 */

export type Language = 'en' | 'ar';

export type StationId = 'hub' | 'services' | 'products' | 'work' | 'tech' | 'team' | 'contact';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: {
    en: string[];
    ar: string[];
    // --------------------------------------------------------------------------
  // 8. ALTAR-INSPIRED ENGAGEMENT MODELS & 4-STEP PROCESS (EDIT HERE)
  // --------------------------------------------------------------------------
  engagementModels: [
    {
      id: 'mvp-sprint',
      tag: { en: 'FAST LAUNCH', ar: 'إطلاق سريع' },
      title: { en: 'MVP Sprint', ar: 'إطلاق المنتج الأولي (MVP)' },
      description: {
        en: 'Go from idea to a working, market-ready web or mobile product in weeks—focused on core features that validate fast.',
        ar: 'حوّل فكرتك إلى منتج ويب أو جوال جاهز للسوق خلال أسابيع، مع التركيز على الميزات الأساسية.',
      },
      highlights: {
        en: ['Scope & Wireframes', 'Core Web/Mobile Build', 'Launch Ready'],
        ar: ['تحديد النطاق والواجهات', 'برمجة النسخة الأساسية', 'جاهز للإطلاق'],
      },
    },
    {
      id: 'full-product',
      tag: { en: 'MOST POPULAR', ar: 'الأكثر طلباً' },
      title: { en: 'Full-Stack Product Build', ar: 'بناء منتج متكامل' },
      description: {
        en: 'End-to-end SaaS platforms, admin dashboards, APIs, and cross-platform mobile apps engineered for scale.',
        ar: 'منصات SaaS متكاملة، لوحات تحكم، واجهات برمجة، وتطبيقات جوال مصممة للنمو والتوسع.',
      },
      highlights: {
        en: ['Custom UI/UX System', 'Web + Mobile + API', 'Bilingual AR/EN RTL'],
        ar: ['تصميم UI/UX مخصص', 'ويب + جوال + API', 'دعم العربية والإنجليزية'],
      },
    },
    {
      id: 'tech-partner',
      tag: { en: 'ONGOING', ar: 'شراكة مستمرة' },
      title: { en: 'Dedicated Tech Partner', ar: 'شريك تقني مخصص' },
      description: {
        en: 'Continuous feature shipping, performance optimization, and reliable engineering support as your product grows.',
        ar: 'تطوير مستمر للميزات، تحسين الأداء، ودعم هندسي موثوق مع نمو مشروعك.',
      },
      highlights: {
        en: ['Weekly Releases', 'Codebase Ownership', 'Direct @arctech.ye Access'],
        ar: ['تحديثات أسبوعية', 'جودة كود عالية', 'تواصل مباشر مع الفريق'],
      },
    },
  ],

  processSteps: [
    {
      step: '01',
      title: { en: 'Product Scope', ar: 'تحديد النطاق' },
      description: {
        en: 'We map your core user flows, technical requirements, and realistic delivery milestones.',
        ar: 'نحدد مسارات المستخدم، المتطلبات التقنية، وخطة التسليم بدقة.',
      },
    },
    {
      step: '02',
      title: { en: 'UI/UX & Architecture', ar: 'التصميم والهندسة' },
      description: {
        en: 'Clean system architecture paired with modern, 100% custom interfaces in AR/EN.',
        ar: 'هندسة برمجية نظيفة مع واجهات عصرية متوافقة مع العربية والإنجليزية.',
      },
    },
    {
      step: '03',
      title: { en: 'Iterative Build', ar: 'البناء والتطوير' },
      description: {
        en: 'Fast, transparent sprints with working previews so you see real progress every week.',
        ar: 'تطوير مرحلي سريع مع معاينات دورية لمتابعة التقدم أولاً بأول.',
      },
    },
    {
      step: '04',
      title: { en: 'Launch & Scale', ar: 'الإطلاق والتوسع' },
      description: {
        en: 'Production deployment, store publishing, performance tuning, and post-launch support.',
        ar: 'نشر الإنتاج، الرفع على المتاجر، ضبط الأداء، ودعم ما بعد الإطلاق.',
      },
    },
  ],

  techStack: [
    'TypeScript',
    'React',
    'Next.js',
    'React Native',
    'Flutter',
    'Node.js',
    'PostgreSQL',
    'REST & GraphQL',
  ],

  // --------------------------------------------------------------------------
  // 9. PRODUCTS LIST (EDIT / ADD YOUR SAAS & DIGITAL PRODUCTS HERE)
  // --------------------------------------------------------------------------
  productsList: [
    {
      id: 'prod-store-os',
      status: { en: 'READY TO DEPLOY', ar: 'جاهز للتشغيل' },
      title: { en: 'ARC Commerce Kit', ar: 'منصة التجارة السريعة ARC' },
      description: {
        en: 'Bilingual AR/EN storefront + mobile ordering app + inventory dashboard ready to brand and launch in days.',
        ar: 'متجر إلكتروني ثنائي اللغة مع تطبيق طلبات ولوحة إدارة مخزون جاهز للتخصيص والإطلاق خلال أيام.',
      },
      features: {
        en: ['RTL Arabic Native', 'Order Tracking', 'Admin Analytics'],
        ar: ['دعم عربي أصيل', 'تتبع الطلبات', 'تحليلات المبيعات'],
      },
    },
    {
      id: 'prod-booking-saas',
      status: { en: 'SAAS PLATFORM', ar: 'منصة SaaS' },
      title: { en: 'ARC Booking & Queue OS', ar: 'نظام الحجوزات والمواعيد الذكي' },
      description: {
        en: 'Multi-branch appointment, clinic, or service booking system with automated customer notifications.',
        ar: 'نظام حجز مواعيد متعدد الفروع للعيادات والخدمات مع إشعارات تلقائية للعملاء.',
      },
      features: {
        en: ['Multi-Branch Support', 'Instant Alerts', 'Staff Roles'],
        ar: ['دعم فروع متعددة', 'تنبيهات فورية', 'صلاحيات الموظفين'],
      },
    },
    {
      id: 'prod-crm-lite',
      status: { en: 'CUSTOMIZABLE', ar: 'قابل للتخصيص' },
      title: { en: 'ARC Operations & CRM', ar: 'نظام إدارة العمليات والعملاء' },
      description: {
        en: 'Lightweight client portal, invoice tracker, and project pipeline built for growing service teams.',
        ar: 'بوابة عملاء خفيفة، تتبع الفواتير، وإدارة المشاريع مصممة لفرق الخدمات المتنامية.',
      },
      features: {
        en: ['Client Portal', 'Invoice & Milestones', 'Role Permissions'],
        ar: ['بوابة للعملاء', 'الفواتير والمراحل', 'إدارة الصلاحيات'],
      },
    },
  ],

  // --------------------------------------------------------------------------
  // 10. TECH CATEGORIES (EDIT / ADD YOUR STACK DETAILS HERE)
  // --------------------------------------------------------------------------
  techCategories: [
    {
      id: 'tech-frontend',
      title: { en: 'Frontend & Interactive UI', ar: 'الواجهات والتجارب التفاعلية' },
      items: ['React', 'Next.js', 'TypeScript', 'Vite', 'Tailwind / Design Systems'],
    },
    {
      id: 'tech-mobile',
      title: { en: 'Cross-Platform Mobile', ar: 'تطبيقات الجوال' },
      items: ['React Native', 'Flutter', 'iOS & Android Store Builds', 'Push Notifications'],
    },
    {
      id: 'tech-backend',
      title: { en: 'Backend, APIs & Cloud', ar: 'الخوادم وقواعد البيانات' },
      items: ['Node.js', 'PostgreSQL', 'Firebase / Supabase', 'REST & GraphQL'],
    },
    {
      id: 'tech-ai',
      title: { en: 'Automation & AI Workflows', ar: 'الأتمتة والذكاء الاصطناعي' },
      items: ['Custom AI Assistants', 'Webhook Pipelines', 'CRM & WhatsApp/IG Integrations'],
    },
  ],
};
  timeline: LocalizedText;
}

export interface ProjectItem {
  id: string;
  category: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  stack: string[];
  year: string;
  accent: 'copper' | 'navy' | 'ivory';
}

export interface TeamPillar {
  id: string;
  metric: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const siteContent = {
  // --------------------------------------------------------------------------
  // 1. BRAND & CONTACT DETAILS (EDIT HERE)
  // --------------------------------------------------------------------------
  brand: {
    name: 'ARC Tech',
    handle: '@arctech.ye',
    tagline: {
      en: 'Software & Digital Product Studio',
      ar: 'حلول برمجية وتطوير منتجات رقمية',
    },
    location: {
      en: 'Yemen • Remote Worldwide',
      ar: 'اليمن • نعمل عن بُعد عالمياً',
    },
  },

  contact: {
    instagramHandle: '@arctech.ye',
    instagramUrl: 'https://www.instagram.com/arctech.ye/',
    // Optional secondary channels (leave empty string "" to hide)
    whatsappUrl: '',
    email: '',
    responseTime: {
      en: 'Usually replies within a few hours on Instagram DM',
      ar: 'نرد عادةً خلال ساعات قليلة عبر رسائل إنستغرام',
    },
  },

  // --------------------------------------------------------------------------
  // 2. LOADING / BOOT SCREEN STRINGS
  // --------------------------------------------------------------------------
  preloader: {
    subtitle: {
      en: 'ARC-TECH BIOS v3.0 // CONTROL DECK INITIALIZATION',
      ar: 'نظام ARC-TECH v3.0 // تهيئة منصة التحكم',
    },
    logs: [
      'C:\\ARC_TECH> boot --deck control-v3 --palette 60-30-10',
      '[ OK ] Mounting 60% Obsidian-Black / 30% Midnight Navy / 10% Copper...',
      '[ OK ] Loading 2.5D control deck & monitor layers...',
      '[ OK ] Calibrating WebAudio ambient studio engine...',
      '[READY] System online. Press ENTER or click below to launch.',
    ],
    enterButton: {
      en: '> LAUNCH_STUDIO.EXE',
      ar: '> تشغيل_الاستوديو',
    },
    audioHint: {
      en: '// audio is muted by default — click Sound icon anytime to enable',
      ar: '// الصوت مكتوم افتراضياً — يمكنك تشغيله من أيقونة الصوت في أي وقت',
    },
  },

  // --------------------------------------------------------------------------
  // 3. HUD & NAVIGATION CONTROLS
  // --------------------------------------------------------------------------
  hud: {
    soundOn: { en: 'Sound On', ar: 'الصوت يعمل' },
    soundOff: { en: 'Muted', ar: 'مكتوم' },
    themeNavy: { en: 'Navy Mode', ar: 'الوضع الكحلي' },
    themeIvory: { en: 'Ivory Mode', ar: 'الوضع العاجي' },
    prevStation: { en: 'Prev', ar: 'السابق' },
    nextStation: { en: 'Next', ar: 'التالي' },
    dragHint: {
      en: 'Click the monitor to enter ARC OS • Click outside or press Esc for Room View',
      ar: 'انقر على الشاشة للدخول إلى النظام • انقر خارجها أو اضغط Esc للعودة للغرفة',
    },
    openPanel: { en: 'Inspect Station', ar: 'عرض التفاصيل' },
    closePanel: { en: 'Minimize', ar: 'تصغير' },
  },

  // --------------------------------------------------------------------------
  // 4. 3D STATIONS (PLACE-TO-PLACE NAVIGATION)
  // --------------------------------------------------------------------------
  stations: {
    hub: {
      id: 'hub' as StationId,
      navLabel: { en: 'Room View', ar: 'الغرفة' },
      badge: { en: '01 / OVERVIEW', ar: '01 / نظرة عامة' },
      title: {
        en: 'Engineering Digital Products That Scale.',
        ar: 'نصنع منتجات رقمية وبرمجيات قابلة للتوسع.',
      },
      description: {
        en: 'ARC Tech (@arctech.ye) is a faceless engineering & design team building high-performance web platforms, mobile apps, and custom digital systems.',
        ar: 'فريق ARC Tech (@arctech.ye) هو فريق هندسي وتصميمي يركز على بناء منصات الويب عالية الأداء، تطبيقات الجوال، والأنظمة الرقمية المخصصة بأسلوب احترافي.',
      },
      primaryCta: {
        en: 'Explore Services',
        ar: 'استكشف خدماتنا',
      },
      secondaryCta: {
        en: 'Message @arctech.ye',
        ar: 'راسلنا على إنستغرام',
      },
    },

    services: {
      id: 'services' as StationId,
      navLabel: { en: 'Services', ar: 'الخدمات' },
      badge: { en: '02 / SERVICES', ar: '02 / خدماتنا' },
      title: {
        en: 'Web & Mobile App Development',
        ar: 'تطوير تطبيقات الويب والجوال',
      },
      description: {
        en: 'From interactive frontends and SaaS dashboards to cross-platform mobile apps—crafted with clean architecture and modern UI.',
        ar: 'من الواجهات التفاعلية ولوحات تحكم SaaS إلى تطبيقات الجوال المتكاملة — بهندسة برمجية نظيفة وتجربة مستخدم عصرية.',
      },
    },

    products: {
      id: 'products' as StationId,
      navLabel: { en: 'Products', ar: 'المنتجات' },
      badge: { en: '03 / SAAS & DIGITAL PRODUCTS', ar: '03 / منتجاتنا الرقمية' },
      title: {
        en: 'Ready-to-Launch Products & Systems',
        ar: 'منتجات وأنظمة جاهزة للإطلاق',
      },
      description: {
        en: 'Beyond custom client builds, ARC Tech engineers modular SaaS tools, commerce kits, and automation systems ready to deploy for your business.',
        ar: 'إلى جانب البرمجة المخصصة، يطوّر فريق ARC Tech منتجات SaaS وأنظمة جاهزة للتشغيل الفوري لأعمالك.',
      },
    },

    work: {
      id: 'work' as StationId,
      navLabel: { en: 'Showcase', ar: 'أعمالنا' },
      badge: { en: '04 / SELECTED WORK', ar: '04 / نماذج مختارة' },
      title: {
        en: '100% Faceless. 100% Product-Focused.',
        ar: 'تركيز كامل على جودة المنتج والتنفيذ.',
      },
      description: {
        en: 'Explore sample architectures and interactive digital builds designed for speed, clarity, and conversion.',
        ar: 'استعرض نماذج من الأنظمة والواجهات الرقمية المصممة للسرعة، الوضوح، وتحقيق النتائج.',
      },
    },

    tech: {
      id: 'tech' as StationId,
      navLabel: { en: 'Tech', ar: 'التقنيات' },
      badge: { en: '05 / TECHNOLOGY & ARCHITECTURE', ar: '05 / التقنيات والهندسة' },
      title: {
        en: 'Modern Stack Built for Speed & Scale',
        ar: 'تقنيات حديثة مصممة للسرعة والتوسع',
      },
      description: {
        en: 'We choose battle-tested, maintainable technologies so your product stays fast, secure, and easy to scale.',
        ar: 'نختار تقنيات موثوقة وسهلة الصيانة لضمان سرعة وأمان وقابلية توسع منتجك.',
      },
    },

    team: {
      id: 'team' as StationId,
      navLabel: { en: 'About Us', ar: 'من نحن' },
      badge: { en: '06 / ABOUT ARC TECH', ar: '06 / عن الفريق' },
      title: {
        en: 'Built by Engineers & Visual Architects',
        ar: 'فريق من المهندسين ومصممي التجارب الرقمية',
      },
      description: {
        en: 'We operate as a tight-knit, 100% faceless technical studio—letting code quality, clean interfaces, and reliable delivery speak for us.',
        ar: 'نعمل كاستوديو تقني متكامل بدون ظهور شخصي، لنجعل جودة الكود، دقة الواجهات، والالتزام بالتسليم هي واجهتنا الحقيقية.',
      },
    },

    contact: {
      id: 'contact' as StationId,
      navLabel: { en: 'Contact', ar: 'تواصل معنا' },
      badge: { en: '07 / START A PROJECT', ar: '07 / ابدأ مشروعك' },
      title: {
        en: 'Ready to Build Something Remarkable?',
        ar: 'جاهز لبناء مشروعك الرقمي القادم؟',
      },
      description: {
        en: 'Send us a DM on Instagram with your idea, timeline, or project goals. We will reply with a clear roadmap and estimate.',
        ar: 'أرسل لنا رسالة على إنستغرام بفكرة مشروعك أو متطلباتك، وسنرد عليك بخطة واضحة وتصور مبدئي للتنفيذ.',
      },
      ctaButton: {
        en: 'DM @arctech.ye on Instagram',
        ar: 'راسل @arctech.ye على إنستغرام',
      },
    },
  },

  // --------------------------------------------------------------------------
  // 5. SERVICES LIST (EDIT / ADD / REMOVE SERVICES HERE)
  // --------------------------------------------------------------------------
  servicesList: [
    {
      id: 'web-platforms',
      code: 'SVC-01',
      title: {
        en: 'Custom Web Applications & SaaS',
        ar: 'تطبيقات الويب المخصصة ومنصات SaaS',
      },
      summary: {
        en: 'Fast, scalable web apps, admin dashboards, and interactive 3D/brand experiences built with React, Next.js, and TypeScript.',
        ar: 'تطبيقات ويب سريعة وقابلة للتوسع، لوحات تحكم، وتجارب تفاعلية مبنية بأحدث تقنيات الويب.',
      },
      deliverables: {
        en: ['Responsive UI/UX', 'REST / GraphQL APIs', 'Admin Dashboards', 'Performance & SEO'],
        ar: ['واجهات متجاوبة', 'ربط قواعد البيانات والـ API', 'لوحات تحكم متقدمة', 'تحسين السرعة والأداء'],
      },
      timeline: { en: '2 – 6 Weeks', ar: '٢ – ٦ أسابيع' },
    },
    {
      id: 'mobile-apps',
      code: 'SVC-02',
      title: {
        en: 'iOS & Android Mobile Apps',
        ar: 'تطبيقات الجوال (iOS و Android)',
      },
      summary: {
        en: 'Cross-platform mobile applications with smooth animations, push notifications, offline support, and store-ready builds.',
        ar: 'تطبيقات جوال متكاملة للنظامين بحركة سلسة، إشعارات فورية، وتجهيز كامل للنشر على المتاجر.',
      },
      deliverables: {
        en: ['iOS & Android Builds', 'Authentication & Payments', 'Real-time Sync', 'App Store Launch'],
        ar: ['نسختا iOS و Android', 'أنظمة الحسابات والدفع', 'مزامنة فورية للبيانات', 'النشر على المتاجر'],
      },
      timeline: { en: '4 – 8 Weeks', ar: '٤ – ٨ أسابيع' },
    },
    {
      id: 'landing-3d',
      code: 'SVC-03',
      title: {
        en: 'Interactive Brand & 3D Websites',
        ar: 'مواقع العلامات التجارية والتجارب ثلاثية الأبعاد',
      },
      summary: {
        en: 'Memorable WebGL & 3D showcase websites designed to elevate tech brands, startups, and product launches.',
        ar: 'مواقع تعريفية وتجارب WebGL ثلاثية الأبعاد تمنح علامتك التجارية حضوراً رقمياً استثنائياً.',
      },
      deliverables: {
        en: ['Custom 3D Scenes', 'Bilingual AR/EN RTL', 'Motion Choreography', 'Editable Content Config'],
        ar: ['مشاهد 3D مخصصة', 'دعم العربية والإنجليزية', 'حركات وتنقلات سلسة', 'ملف محتوى سهل التعديل'],
      },
      timeline: { en: '1 – 3 Weeks', ar: '١ – ٣ أسابيع' },
    },
  ] as ServiceItem[],

  // --------------------------------------------------------------------------
  // 6. SHOWCASE / SELECTED WORK (EDIT / ADD / REMOVE PROJECTS HERE)
  // --------------------------------------------------------------------------
  projectsList: [
    {
      id: 'proj-commerce',
      category: { en: 'MOBILE & WEB', ar: 'جوال وويب' },
      title: {
        en: 'Omnichannel Commerce Engine',
        ar: 'منصة تجارة إلكترونية متكاملة',
      },
      description: {
        en: 'Unified storefront, mobile app, and live inventory dashboard built for high-volume regional retail.',
        ar: 'متجر إلكتروني وتطبيق جوال مع لوحة إدارة مخزون لحظية ومزامنة فورية للطلبات.',
      },
      stack: ['React Native', 'Next.js', 'PostgreSQL'],
      year: '2026',
      accent: 'copper',
    },
    {
      id: 'proj-fintech',
      category: { en: 'WEB PLATFORM', ar: 'منصة ويب' },
      title: {
        en: 'Analytics & Operations Hub',
        ar: 'مركز تحليلات وإدارة العمليات',
      },
      description: {
        en: 'Dark-mode telemetry dashboard with role-based access, automated reporting, and bilingual RTL support.',
        ar: 'لوحة تحكم تحليلية بتقارير تلقائية، صلاحيات متعددة، ودعم كامل للغة العربية.',
      },
      stack: ['TypeScript', 'React', 'Node.js'],
      year: '2026',
      accent: 'navy',
    },
    {
      id: 'proj-booking',
      category: { en: 'MOBILE APP', ar: 'تطبيق جوال' },
      title: {
        en: 'Service Booking & Dispatch App',
        ar: 'تطبيق حجز وإدارة الخدمات',
      },
      description: {
        en: 'Real-time scheduling, instant notifications, and streamlined customer onboarding flow.',
        ar: 'نظام جدولة فوري مع إشعارات لحظية وتجربة استخدام مبسطة وسريعة.',
      },
      stack: ['Flutter', 'Firebase', 'REST API'],
      year: '2025',
      accent: 'ivory',
    },
  ] as ProjectItem[],

  // --------------------------------------------------------------------------
  // 7. TEAM PILLARS (EDIT HERE)
  // --------------------------------------------------------------------------
  teamPillars: [
    {
      id: 'pillar-1',
      metric: '100%',
      title: { en: 'Faceless & Product-Driven', ar: 'تركيز كامل على المنتج' },
      description: {
        en: 'No fluff—every hour goes into clean code, thoughtful UX, and reliable architecture.',
        ar: 'نركز بالكامل على جودة الكود، سلاسة التجربة، وبنية برمجية يعتمد عليها.',
      },
    },
    {
      id: 'pillar-2',
      metric: 'AR / EN',
      title: { en: 'Native Bilingual Craft', ar: 'إتقان العربية والإنجليزية' },
      description: {
        en: 'True RTL-first Arabic typography paired with crisp Latin UI systems.',
        ar: 'تصميم أصيل للغة العربية من اليمين لليسار مع تناسق تام للواجهات الإنجليزية.',
      },
    },
    {
      id: 'pillar-3',
      metric: '24/7',
      title: { en: 'Direct Instagram Access', ar: 'تواصل مباشر وسريع' },
      description: {
        en: 'Direct communication with the engineering team via @arctech.ye.',
        ar: 'تواصل مباشر مع الفريق الهندسي عبر حسابنا الرسمي @arctech.ye.',
      },
    },
  ] as TeamPillar[],
  // --------------------------------------------------------------------------
  // 8. ALTAR-INSPIRED ENGAGEMENT MODELS & 4-STEP PROCESS (EDIT HERE)
  // --------------------------------------------------------------------------
  engagementModels: [
    {
      id: 'mvp-sprint',
      tag: { en: 'FAST LAUNCH', ar: 'إطلاق سريع' },
      title: { en: 'MVP Sprint', ar: 'إطلاق المنتج الأولي (MVP)' },
      description: {
        en: 'Go from idea to a working, market-ready web or mobile product in weeks—focused on core features that validate fast.',
        ar: 'حوّل فكرتك إلى منتج ويب أو جوال جاهز للسوق خلال أسابيع، مع التركيز على الميزات الأساسية.',
      },
      highlights: {
        en: ['Scope & Wireframes', 'Core Web/Mobile Build', 'Launch Ready'],
        ar: ['تحديد النطاق والواجهات', 'برمجة النسخة الأساسية', 'جاهز للإطلاق'],
      },
    },
    {
      id: 'full-product',
      tag: { en: 'MOST POPULAR', ar: 'الأكثر طلباً' },
      title: { en: 'Full-Stack Product Build', ar: 'بناء منتج متكامل' },
      description: {
        en: 'End-to-end SaaS platforms, admin dashboards, APIs, and cross-platform mobile apps engineered for scale.',
        ar: 'منصات SaaS متكاملة، لوحات تحكم، واجهات برمجة، وتطبيقات جوال مصممة للنمو والتوسع.',
      },
      highlights: {
        en: ['Custom UI/UX System', 'Web + Mobile + API', 'Bilingual AR/EN RTL'],
        ar: ['تصميم UI/UX مخصص', 'ويب + جوال + API', 'دعم العربية والإنجليزية'],
      },
    },
    {
      id: 'tech-partner',
      tag: { en: 'ONGOING', ar: 'شراكة مستمرة' },
      title: { en: 'Dedicated Tech Partner', ar: 'شريك تقني مخصص' },
      description: {
        en: 'Continuous feature shipping, performance optimization, and reliable engineering support as your product grows.',
        ar: 'تطوير مستمر للميزات، تحسين الأداء، ودعم هندسي موثوق مع نمو مشروعك.',
      },
      highlights: {
        en: ['Weekly Releases', 'Codebase Ownership', 'Direct @arctech.ye Access'],
        ar: ['تحديثات أسبوعية', 'جودة كود عالية', 'تواصل مباشر مع الفريق'],
      },
    },
  ],

  processSteps: [
    {
      step: '01',
      title: { en: 'Product Scope', ar: 'تحديد النطاق' },
      description: {
        en: 'We map your core user flows, technical requirements, and realistic delivery milestones.',
        ar: 'نحدد مسارات المستخدم، المتطلبات التقنية، وخطة التسليم بدقة.',
      },
    },
    {
      step: '02',
      title: { en: 'UI/UX & Architecture', ar: 'التصميم والهندسة' },
      description: {
        en: 'Clean system architecture paired with modern, 100% custom interfaces in AR/EN.',
        ar: 'هندسة برمجية نظيفة مع واجهات عصرية متوافقة مع العربية والإنجليزية.',
      },
    },
    {
      step: '03',
      title: { en: 'Iterative Build', ar: 'البناء والتطوير' },
      description: {
        en: 'Fast, transparent sprints with working previews so you see real progress every week.',
        ar: 'تطوير مرحلي سريع مع معاينات دورية لمتابعة التقدم أولاً بأول.',
      },
    },
    {
      step: '04',
      title: { en: 'Launch & Scale', ar: 'الإطلاق والتوسع' },
      description: {
        en: 'Production deployment, store publishing, performance tuning, and post-launch support.',
        ar: 'نشر الإنتاج، الرفع على المتاجر، ضبط الأداء، ودعم ما بعد الإطلاق.',
      },
    },
  ],

  techStack: [
    'TypeScript',
    'React',
    'Next.js',
    'React Native',
    'Flutter',
    'Node.js',
    'PostgreSQL',
    'REST & GraphQL',
  ],

  // --------------------------------------------------------------------------
  // 9. PRODUCTS LIST (EDIT / ADD YOUR SAAS & DIGITAL PRODUCTS HERE)
  // --------------------------------------------------------------------------
  productsList: [
    {
      id: 'prod-store-os',
      status: { en: 'READY TO DEPLOY', ar: 'جاهز للتشغيل' },
      title: { en: 'ARC Commerce Kit', ar: 'منصة التجارة السريعة ARC' },
      description: {
        en: 'Bilingual AR/EN storefront + mobile ordering app + inventory dashboard ready to brand and launch in days.',
        ar: 'متجر إلكتروني ثنائي اللغة مع تطبيق طلبات ولوحة إدارة مخزون جاهز للتخصيص والإطلاق خلال أيام.',
      },
      features: {
        en: ['RTL Arabic Native', 'Order Tracking', 'Admin Analytics'],
        ar: ['دعم عربي أصيل', 'تتبع الطلبات', 'تحليلات المبيعات'],
      },
    },
    {
      id: 'prod-booking-saas',
      status: { en: 'SAAS PLATFORM', ar: 'منصة SaaS' },
      title: { en: 'ARC Booking & Queue OS', ar: 'نظام الحجوزات والمواعيد الذكي' },
      description: {
        en: 'Multi-branch appointment, clinic, or service booking system with automated customer notifications.',
        ar: 'نظام حجز مواعيد متعدد الفروع للعيادات والخدمات مع إشعارات تلقائية للعملاء.',
      },
      features: {
        en: ['Multi-Branch Support', 'Instant Alerts', 'Staff Roles'],
        ar: ['دعم فروع متعددة', 'تنبيهات فورية', 'صلاحيات الموظفين'],
      },
    },
    {
      id: 'prod-crm-lite',
      status: { en: 'CUSTOMIZABLE', ar: 'قابل للتخصيص' },
      title: { en: 'ARC Operations & CRM', ar: 'نظام إدارة العمليات والعملاء' },
      description: {
        en: 'Lightweight client portal, invoice tracker, and project pipeline built for growing service teams.',
        ar: 'بوابة عملاء خفيفة، تتبع الفواتير، وإدارة المشاريع مصممة لفرق الخدمات المتنامية.',
      },
      features: {
        en: ['Client Portal', 'Invoice & Milestones', 'Role Permissions'],
        ar: ['بوابة للعملاء', 'الفواتير والمراحل', 'إدارة الصلاحيات'],
      },
    },
  ],

  // --------------------------------------------------------------------------
  // 10. TECH CATEGORIES (EDIT / ADD YOUR STACK DETAILS HERE)
  // --------------------------------------------------------------------------
  techCategories: [
    {
      id: 'tech-frontend',
      title: { en: 'Frontend & Interactive UI', ar: 'الواجهات والتجارب التفاعلية' },
      items: ['React', 'Next.js', 'TypeScript', 'Vite', 'Tailwind / Design Systems'],
    },
    {
      id: 'tech-mobile',
      title: { en: 'Cross-Platform Mobile', ar: 'تطبيقات الجوال' },
      items: ['React Native', 'Flutter', 'iOS & Android Store Builds', 'Push Notifications'],
    },
    {
      id: 'tech-backend',
      title: { en: 'Backend, APIs & Cloud', ar: 'الخوادم وقواعد البيانات' },
      items: ['Node.js', 'PostgreSQL', 'Firebase / Supabase', 'REST & GraphQL'],
    },
    {
      id: 'tech-ai',
      title: { en: 'Automation & AI Workflows', ar: 'الأتمتة والذكاء الاصطناعي' },
      items: ['Custom AI Assistants', 'Webhook Pipelines', 'CRM & WhatsApp/IG Integrations'],
    },
  ],
};
