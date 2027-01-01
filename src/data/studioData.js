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
    label: 'Interactive 3D Digital Photo Album (QR + Music)',
    price: '₹2,499+ /Album',
    service: 'Interactive 3D Digital Photo Album',
    plan: 'Essential Album (25 Photos · 3D Flip) (₹2,499 /Album)'
  },
  {
    label: 'Responsive Business & MERN Websites (Vercel Ready)',
    price: '₹5,999 – ₹11,499',
    service: 'Website Design, GMB & SEO Setup',
    plan: '5 Page Dynamic MERN Website (₹11,499)'
  },
  {
    label: 'Creative Add-Ons — 3D E-Invites, QR Menus & Lookbooks',
    price: '₹999+ /Pack',
    service: 'Creative Add-Ons — E-Invites, QR Menu & Lookbooks',
    plan: 'Digital E-Invite / Motion Card (₹999 /Invite)'
  },
  {
    label: 'Graphic Design — 3 Posts / Week (Weekly Delivery)',
    price: '₹449 /Week',
    service: 'Graphic Design — Weekly Social Media Posts',
    plan: '3 Posts / Week (₹449 /Week)'
  },
  {
    label: 'AI Reels & 3D Motion Shorts — 1 Reel / Week',
    price: '₹699 /Week',
    service: 'AI Reels & 3D Motion Shorts — Weekly Retainers',
    plan: '1 AI Reel / Week (₹699 /Week)'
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
    github: 'https://github.com/Mayank-Bhandari193/digital-pulse-mb',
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
    github: 'https://github.com/Mayank-Bhandari193/loop11',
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
    github: 'https://github.com/Mayank-Bhandari193/trust-group-foundation-option3',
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
    github: 'https://github.com/Mayank-Bhandari193/bookStoreApp',
    highlight: 'MERN Architecture'
  }
];

export const ALBUM_PAGES = [
  {
    chapter: 'Chapter 01 · Flagship Web',
    title: '3D Brand & Studio Experiences',
    caption: 'Interactive landing pages, 3D motion hero scenes & high-conversion layouts engineered for modern founders.',
    tag: '₹1,00,000 Flagship 3D',
    image: '/assets/img/samples/web-landing-sample.jpg'
  },
  {
    chapter: 'Chapter 02 · SaaS & Dashboards',
    title: 'MERN & AI Application UI',
    caption: 'Clean analytics dashboards, multi-tenant platforms & responsive web apps deployed on Vercel.',
    tag: 'MERN Stack',
    image: '/assets/img/samples/web-apps-sample.jpg'
  },
  {
    chapter: 'Chapter 03 · Product Studio',
    title: 'E-Commerce Catalog Retouching',
    caption: 'Studio lighting, pure background cutouts & marketplace polish for Amazon, Flipkart and D2C brands.',
    tag: '₹749+/Wk',
    image: '/assets/img/samples/prod-headphones-after.jpg'
  },
  {
    chapter: 'Chapter 04 · Luxury Watch',
    title: 'Sharp Detail & Glare Control',
    caption: 'Crisp product framing built for interactive 3D lookbooks and digital photo albums.',
    tag: '3D Lookbook',
    image: '/assets/img/samples/prod-watch-after.jpg'
  },
  {
    chapter: 'Chapter 05 · Brand Posters',
    title: 'Social & Campaign Visuals',
    caption: 'High-contrast festival posters, course banners, and studio rate cards crafted for instant client clarity.',
    tag: '₹449+/Wk',
    image: '/assets/img/digital-pulse-2027-poster.jpg'
  },
  {
    chapter: 'Chapter 06 · Client Identity',
    title: 'Sparrow Eye & Local Brand Growth',
    caption: 'Cohesive digital marketing creatives, SEO strategies & web redesigns delivered week by week.',
    tag: 'Design · Grow',
    image: '/assets/img/samples/sparroweye-website.jpg'
  }
];

export const CREATIVE_SAMPLES = [
  {
    id: 'sample-poster-2027',
    category: 'branding',
    title: 'Digital Pulse MB — Studio Rate Card Poster',
    desc: 'High-contrast promotional service matrix designed for WhatsApp & social campaigns.',
    image: '/assets/img/digital-pulse-2027-poster.jpg'
  },
  {
    id: 'sample-flyer',
    category: 'branding',
    title: 'Digital Services Flyer — Growth Campaign',
    desc: 'Conversion-focused service flyer highlighting websites, maintenance & AI video reels.',
    image: '/assets/img/digital-pulse-flyer.jpg'
  },
  {
    id: 'sample-doctornest',
    category: 'posts',
    title: 'DoctorNest Healthcare Social Creative',
    desc: 'Clean healthcare promotional post crafted for patient trust and local reach.',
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
    id: 'sample-prime-laptops',
    category: 'catalog',
    title: 'Prime Computers Product & Promo Visual',
    desc: 'Tech hardware retail showcase banner designed for local & social promotions.',
    image: '/assets/img/samples/prime-laptops.jpg'
  },
  {
    id: 'sample-sparrow-road',
    category: 'posts',
    title: 'Sparrow Eye Brand Campaign Visual',
    desc: 'Visual brand storytelling creative crafted for digital reach.',
    image: '/assets/img/samples/sparroweye-road.jpg'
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
    items: ['Groq LLM & RAG', '3D Photo Albums', 'Technical SEO', 'Google Search Console', 'Graphic & Logo Sets', 'AI Reels & E-Invites']
  }
];

export const HOME_FAQS = [
  {
    q: 'What is included in the ₹1,00,000 3D Animation Website package?',
    a: 'Our Flagship 3D Animation Website (₹1,00,000) includes custom interactive 3D scenes & particle backgrounds, smooth 60fps scroll choreography, an interactive 3D showcase/photo album, full MERN Stack backend (MongoDB + Express + Admin CMS), SEO optimization, and GitHub + Vercel production deployment.'
  },
  {
    q: 'How does the Interactive 3D Digital Photo Album (₹2,499+) work?',
    a: 'Instead of heavy PDFs, we build a fast, mobile-friendly 3D page-flip digital photo album hosted online with a shareable link & QR code. Starting at ₹2,499 for 25 curated photos — perfect for weddings, anniversaries, birthdays, corporate events, or product lookbooks.'
  },
  {
    q: 'Do you also offer affordable starter websites and creative packs?',
    a: 'Yes! Starter websites begin at ₹5,999 (1 Page), ₹8,499 (3 Page), and ₹11,499 (5 Page MERN). Creative minimum packs include Digital E-Invites (₹999), Smart QR Digital Menus/Bio Cards (₹1,999), Social Posts (₹449+/Wk), and AI Reels (₹699+/Wk).'
  },
  {
    q: 'Are Domain, Hosting & Paid Ad Spend included in Website Plans?',
    a: 'Website builds cover UI/3D engineering, responsive development, Vercel deployment setup, and on-page SEO. Custom domain registration, paid hosting upgrades, and paid ad spend are billed separately as per project requirements.'
  },
  {
    q: 'When does the Urgent Priority Charge (+25%) apply?',
    a: 'Standard weekly & milestone delivery has zero rush fee. If you require expedited priority turnaround ahead of the standard schedule, a +25% urgent rush surcharge applies.'
  },
  {
    q: 'How do inquiries work on this MERN website?',
    a: 'Every form validates cleanly, saves directly to our Express + MongoDB API (/api/inquiries), and opens a formatted WhatsApp (+91 9354745077) message for immediate discussion.'
  }
];
