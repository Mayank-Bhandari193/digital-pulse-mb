export const STUDIO_INFO = {
  brand: 'The Digital Pulse MB',
  tagline: 'Design · Develop · 3D Motion · Grow',
  founder: 'Mayank Bhandari',
  roleTitle: 'MERN Stack Developer & 3D Creative Lead',
  qualification: 'MCA (Jain University) · BCA (IITM, GGSIPU)',
  workModel: 'Freelancer & Full-Stack 3D Studio · 1–2 Hr/Day Sprint Model',
  location: 'Najafgarh, New Delhi, India',
  phoneCall: '+91 9818939914',
  phoneDisplay: '9818939914',
  waClientNumber: '919354745077',
  waClientDisplay: '+91 9354745077',
  waHiringNumber: '919818939914',
  waPhotoshootNumber: '919810688624',
  photoshootDisplay: '098106 88624',
  email: 'thedigitalpulsemb@gmail.com',
  personalEmail: 'mayank26070002@gmail.com',
  githubUrl: 'https://github.com/Mayank-Bhandari193',
  linkedinUrl: 'https://www.linkedin.com/in/mayank-bhandari-3318071ab/',
  visionYaarLinkedIn: 'https://in.linkedin.com/in/vision-yaar-2b0253352'
};

export function buildWhatsAppLink(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const LIVE_BAR_PLANS = [
  {
    label: 'Flagship 3D Animation Website (Custom 3D + MERN)',
    price: '₹1,00,000',
    service: 'Website Design, GMB & SEO Setup',
    plan: '3D Animation Website (₹1,00,000)'
  },
  {
    label: 'Advanced MERN Stack Website (MongoDB + Express + React)',
    price: '₹49,999',
    service: 'Website Design, GMB & SEO Setup',
    plan: 'Advanced MERN Stack Website (₹49,999)'
  },
  {
    label: 'Interactive 3D Photo Album (5 / 10 / 15 Pages)',
    price: '₹2,499 – ₹6,999',
    service: 'Interactive 3D Digital Photo Album (5 / 10 / 15 Pages)',
    plan: '5-Page 3D Photo Album (₹2,499 /Album)'
  },
  {
    label: 'Advanced Level Logo Sets (5 Set / 10 Set)',
    price: '₹3,999 / ₹6,999',
    service: 'Advanced Level Logo Sets (5 Set / 10 Set)',
    plan: '5 Advanced Logo Set (₹3,999 /Set)'
  },
  {
    label: 'SEO Strategy & Weekly Schedule (3 / 5 / 7 Sets)',
    price: '₹999+ /Week',
    service: 'SEO Strategy & Weekly Content Schedule',
    plan: '3 SEO Content Sets / Week (₹999 /Week)'
  },
  {
    label: 'AI Reels & 3D Motion Videos — Weekly Packs',
    price: '₹799+ /Week',
    service: 'AI Reels & 3D Motion Video Creation',
    plan: '1 AI Reel / Video per Week (₹799 /Week)'
  }
];

export const ENGINEERING_PROJECTS = [
  {
    id: 'digital-pulse-3d',
    category: 'mern',
    title: 'The Digital Pulse MB — 3D Studio & MERN Platform',
    badge: '3D UI + MERN + Vercel',
    summary:
      'Interactive 3D particle canvas, draggable 3D studio cube, 3D page-flip Photo Album demo, Express + MongoDB REST API & live bundle estimator deployed on Vercel.',
    stack: ['MongoDB', 'Express.js', 'React 19', 'Node.js', '3D Canvas/CSS', 'Vercel'],
    image: '/assets/img/studio/studio-3d-website.jpg',
    highlight: 'Flagship 3D Studio'
  },
  {
    id: 'loop11',
    category: 'fullstack',
    title: 'LOOP11 — AI Customer Feedback Intelligence Platform',
    badge: 'Team Lead · Full-Stack AI',
    summary:
      'Multi-tenant platform consolidating support tickets, reviews & surveys with AI sentiment/intent classification, real-time analytics, RAG-based Ask LOOP & Voice-of-Customer reports.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Groq LLM', 'RAG'],
    image: '/assets/img/samples/web-apps-sample.jpg',
    highlight: 'Built at Zidio (Team Leader)'
  },
  {
    id: 'trust-group-cms',
    category: 'fullstack',
    title: 'Trust Group Foundation — Dynamic CMS & Admin Dashboard',
    badge: 'CMS & Admin Dashboard',
    summary:
      'Multi-section organization web platform with dynamic initiative galleries, content management dashboard, and responsive layouts built for real-world deployment.',
    stack: ['React', 'Next.js', 'Admin CMS', 'Responsive UI', 'Vercel'],
    image: '/assets/img/studio/studio-mern-cms.jpg',
    highlight: 'Production CMS Build'
  },
  {
    id: 'bookstore-mern',
    category: 'mern',
    title: 'BookStore App — MERN Catalog & REST API',
    badge: 'MERN Stack',
    summary:
      'Full-stack MERN web application implementing RESTful CRUD APIs, MongoDB schemas, modular React UI components, and clean client-server separation.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST API'],
    image: '/assets/img/samples/web-landing-sample.jpg',
    highlight: 'MERN Architecture'
  }
];

export const ALBUM_PAGES = [
  {
    chapter: 'Page 01 · Flagship 3D Web',
    title: '3D Interactive Brand Experiences',
    caption: 'Bespoke 3D WebGL scenes, interactive hero showcases & conversion-focused architecture.',
    tag: '₹1,00,000 Flagship 3D',
    image: '/assets/img/studio/studio-3d-website.jpg'
  },
  {
    chapter: 'Page 02 · 3D Photo Album',
    title: 'Interactive Digital Flipbook Albums',
    caption: 'Shareable 5 / 10 / 15-page 3D albums with QR code links, chapter tabs & background music.',
    tag: '₹2,499 – ₹6,999',
    image: '/assets/img/studio/studio-photo-album.jpg'
  },
  {
    chapter: 'Page 03 · MERN Platforms',
    title: 'Full-Stack CMS & SaaS Dashboards',
    caption: 'MongoDB, Express, React & Node.js platforms engineered with protected admin portals.',
    tag: '₹49,999 MERN Build',
    image: '/assets/img/studio/studio-mern-cms.jpg'
  },
  {
    chapter: 'Page 04 · Brand Identity',
    title: 'Advanced 5 & 10-Concept Logo Kits',
    caption: 'Vector monograms, dark/light stationery lockups, color palettes & typography guides.',
    tag: '₹3,999 / ₹6,999',
    image: '/assets/img/studio/studio-logo-kit.jpg'
  },
  {
    chapter: 'Page 05 · AI Reels & Motion',
    title: '9:16 Vertical Kinetic Video Packs',
    caption: 'Scroll-stopping AI Reels & 3D motion shorts crafted with hooks, voice & beat-synced edits.',
    tag: '₹799+/Wk',
    image: '/assets/img/studio/studio-ai-reels.jpg'
  },
  {
    chapter: 'Page 06 · SEO & Catalog',
    title: 'Search Growth & Product Retouching',
    caption: 'Keyword-researched SEO schedules paired with clean studio product cutouts.',
    tag: 'SEO ₹999+/Wk',
    image: '/assets/img/studio/studio-seo-growth.jpg'
  }
];

export const CREATIVE_SAMPLES = [
  {
    id: 'studio-3d-showcase',
    category: 'branding',
    title: '3D Animation Website Architecture',
    desc: 'Custom glassmorphic 3D web stages, particle depth fields & high-conversion brand storytelling.',
    image: '/assets/img/studio/studio-3d-website.jpg'
  },
  {
    id: 'studio-album-showcase',
    category: 'branding',
    title: '3D Digital Photo Album (5 / 10 / 15 Pages)',
    desc: 'Luxury online 3D flipbook album with QR sharing & mobile swipe for events and brand lookbooks.',
    image: '/assets/img/studio/studio-photo-album.jpg'
  },
  {
    id: 'studio-logo-showcase',
    category: 'branding',
    title: 'Advanced Logo & Brand Identity Kit',
    desc: '5-Set & 10-Set custom vector monogram systems with dark luxury stationery mockups.',
    image: '/assets/img/studio/studio-logo-kit.jpg'
  },
  {
    id: 'studio-reels-showcase',
    category: 'posts',
    title: 'AI Reels & 3D Vertical Motion',
    desc: 'High-retention 9:16 vertical Reels & Shorts engineered for Instagram, YouTube & WhatsApp.',
    image: '/assets/img/studio/studio-ai-reels.jpg'
  },
  {
    id: 'studio-seo-showcase',
    category: 'posts',
    title: 'SEO Strategy & Weekly Growth Analytics',
    desc: 'Search-intent titles, descriptions, hashtag clusters & weekly publishing roadmaps.',
    image: '/assets/img/studio/studio-seo-growth.jpg'
  },
  {
    id: 'studio-catalog-showcase',
    category: 'catalog',
    title: 'E-Commerce Product Studio Retouching',
    desc: 'Clean background cutouts, studio shadow polish & marketplace-ready catalog sets.',
    image: '/assets/img/samples/prod-headphones-after.jpg'
  }
];

export const EXPERIENCE_TIMELINE = [
  {
    period: 'Oct 2026 – Present',
    role: 'Website Developer',
    company: 'Sparrow Eye',
    details:
      'Develop and maintain responsive website pages, implement interactive functionality, troubleshoot bugs, and ship ongoing UX improvements.'
  },
  {
    period: '8 Months · 2025–2026',
    role: 'SEO & Web Developer / Growth Hacker',
    company: 'Growth Hacker',
    details:
      'Conducted keyword research, on-page and technical SEO audits, Google Search Console monitoring, and organic traffic growth updates.'
  },
  {
    period: '2 Months',
    role: 'Team Leader · Full-Stack Developer',
    company: 'Zidio, Bengaluru',
    details:
      'Led development of LOOP11, a multi-tenant AI customer feedback intelligence platform using Next.js, TypeScript, Prisma, PostgreSQL, and Groq LLM.'
  },
  {
    period: '2 Months Each',
    role: 'Web & UI/UX Developer Internships',
    company: 'Coding Samurai & Spectra Square',
    details:
      'Built and optimized front-end UI components with HTML5, CSS3, JavaScript, and responsive layout refinements.'
  }
];

export const TECH_STACK_GROUPS = [
  {
    title: 'MERN & 3D Frontend',
    items: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Next.js', '3D WebGL / CSS3D', 'TypeScript', 'JavaScript (ES6+)']
  },
  {
    title: 'Backend, DB & Cloud',
    items: ['Mongoose', 'Prisma', 'PostgreSQL', 'MySQL', 'REST APIs', 'Git & GitHub', 'Vercel', 'AWS / Linux']
  },
  {
    title: 'AI, SEO & Creative',
    items: ['Groq LLM & RAG', '3D Photo Albums', 'Advanced Logo Sets', 'Technical SEO', 'AI Reels & Motion', 'E-Invites & QR Menus']
  }
];

export const HOME_FAQS = [
  {
    q: 'Why are your MERN & 3D Websites priced lower than big agencies while staying high quality?',
    a: 'Traditional agencies charge ₹85,000–₹3,50,000+ due to heavy office & sales overhead. Working directly with Mayank Bhandari gets you clean MERN engineering (₹49,999) or a Flagship 3D Animation Website (₹1,00,000) with zero middlemen.'
  },
  {
    q: 'Are Maintenance, Hosting, Domain & Lead Automation included in the build price?',
    a: 'Build pricing covers UI/3D engineering, responsive development, and initial deployment. Website Maintenance (₹2,500–₹6,000/mo), Domain & Cloud Hosting, and advanced Lead/CRM/Ad Pixel integrations are billed separately according to exact client requirements.'
  },
  {
    q: 'Why is "View Code" locked on the engineering project cards?',
    a: 'To protect proprietary client architectures and source repositories from unauthorized scraping. Genuine clients and recruiters can unlock source previews using an access passcode or request instant access on WhatsApp.'
  },
  {
    q: 'How do the 5 / 10 / 15-Page 3D Digital Photo Albums work?',
    a: 'Instead of heavy static PDFs, we craft an interactive 3D flipbook photo album (5 Pages ₹2,499 · 10 Pages ₹4,499 · 15 Pages ₹6,999) hosted live with a shareable QR link, optional background music & mobile swipe.'
  },
  {
    q: 'What is included in the Advanced 5-Set & 10-Set Logo packages?',
    a: 'Our 5 Advanced Logo Set (₹3,999) and 10 Advanced Logo Set (₹6,999) deliver original vector SVG/PDF/PNG files, dark/light lockups, brand typography, color codes, and 3D presentation mockups.'
  },
  {
    q: 'When does the Urgent Priority Charge (+25%) apply?',
    a: 'Standard sprint delivery has zero rush fee. If a client needs expedited priority turnaround ahead of regular timelines, a +25% urgent surcharge applies.'
  }
];
