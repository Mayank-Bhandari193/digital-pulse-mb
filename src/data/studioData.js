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
    image: '/assets/img/samples/web-landing-sample.jpg',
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
    image: '/assets/img/samples/sparroweye-website.jpg',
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
    image: '/assets/img/samples/sparroweye-redesign.jpg',
    highlight: 'MERN Architecture'
  }
];

export const ALBUM_PAGES = [
  {
    chapter: 'Page 01 · Flagship 3D Web',
    title: '3D Brand & Studio Experiences',
    caption: 'Interactive landing pages, 3D motion hero scenes & high-conversion layouts engineered for modern founders.',
    tag: '₹1,00,000 Flagship 3D',
    image: '/assets/img/samples/web-landing-sample.jpg'
  },
  {
    chapter: 'Page 02 · MERN Platforms',
    title: 'Full-Stack Dashboards & SaaS',
    caption: 'Clean analytics dashboards, MongoDB + Express APIs & scalable web apps deployed on Vercel.',
    tag: '₹49,999 MERN Build',
    image: '/assets/img/samples/web-apps-sample.jpg'
  },
  {
    chapter: 'Page 03 · Product Studio',
    title: 'E-Commerce Catalog Retouching',
    caption: 'Studio lighting, pure background cutouts & marketplace polish for Amazon, Flipkart and D2C brands.',
    tag: '₹749+/Wk',
    image: '/assets/img/samples/prod-headphones-after.jpg'
  },
  {
    chapter: 'Page 04 · Luxury Watch',
    title: 'Sharp Detail & Glare Control',
    caption: 'Crisp product framing built for interactive 3D lookbooks and 5/10/15-page digital photo albums.',
    tag: '5 / 10 / 15 Page Album',
    image: '/assets/img/samples/prod-watch-after.jpg'
  },
  {
    chapter: 'Page 05 · 3D Brand Growth',
    title: 'Sparrow Eye Digital Strategy',
    caption: 'High-impact 3D promotional visuals, web engineering & SEO roadmaps crafted for business growth.',
    tag: 'SEO + Creative',
    image: '/assets/img/samples/sparroweye-road.jpg'
  },
  {
    chapter: 'Page 06 · Client Web Design',
    title: 'Responsive Multi-Page Systems',
    caption: 'Custom business websites engineered around speed, mobile conversion & direct lead capture.',
    tag: '₹14,999+ Websites',
    image: '/assets/img/samples/sparroweye-website.jpg'
  }
];

export const CREATIVE_SAMPLES = [
  {
    id: 'sample-sparrow-road',
    category: 'branding',
    title: 'Sparrow Eye — 3D Digital Growth Campaign',
    desc: 'High-contrast 3D promotional visual highlighting web development, SEO & app engineering.',
    image: '/assets/img/samples/sparroweye-road.jpg'
  },
  {
    id: 'sample-sparrow-web',
    category: 'branding',
    title: 'Custom Website Showcase Creative',
    desc: 'Clean multi-device website presentation banner designed for B2B client pitches.',
    image: '/assets/img/samples/sparroweye-website.jpg'
  },
  {
    id: 'sample-doctornest',
    category: 'posts',
    title: 'DoctorNest Healthcare Brand Layout',
    desc: 'Clean healthcare visual & print-ready prescription layout built for clinical trust.',
    image: '/assets/img/samples/doctornest-flyer.jpg'
  },
  {
    id: 'sample-itec-dm',
    category: 'posts',
    title: 'ITEC Digital Marketing Course Creative',
    desc: 'Course enrollment banner with structured hierarchy and strong call-to-action.',
    image: '/assets/img/samples/itec-master-dm.jpg'
  },
  {
    id: 'sample-itec-vfx',
    category: 'posts',
    title: 'Video Editing, VFX & Animation Creative',
    desc: 'Dynamic visual layout showcasing motion reels, VFX & creative production.',
    image: '/assets/img/samples/itec-video-vfx.jpg'
  },
  {
    id: 'sample-prime-laptops',
    category: 'catalog',
    title: 'Prime Computers Hardware Showcase',
    desc: 'Tech retail banner designed for local & social promotions with crisp product cutouts.',
    image: '/assets/img/samples/prime-laptops.jpg'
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
