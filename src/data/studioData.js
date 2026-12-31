export const STUDIO_INFO = {
  brand: 'The Digital Pulse MB',
  tagline: 'Design · Develop · Grow',
  founder: 'Mayank Bhandari',
  roleTitle: 'MERN Stack Developer & Creative Lead',
  qualification: 'MCA (8.4 CGPA) · BCA (8.3 CGPA)',
  workModel: 'Freelancer & Full-Stack Builder · 1–2 Hr/Day Sprint Model',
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
    label: 'MERN Stack & Responsive Websites (Vercel Ready)',
    price: '₹5,999 – ₹11,499',
    service: 'Website Design, GMB & SEO Setup',
    plan: '3 Page Website (₹8,499)'
  },
  {
    label: 'Graphic Design — 3 Posts / Week (Weekly Delivery)',
    price: '₹449 /Week',
    service: 'Graphic Design — Weekly Social Media Posts',
    plan: '3 Posts / Week (₹449 /Week)'
  },
  {
    label: 'AI Reels — 1 AI Reel / Week (15–30s)',
    price: '₹699 /Week',
    service: 'Reels & AI Video Creation — Weekly Retainer Packs',
    plan: '1 AI Reel / Week (₹699 /Week)'
  },
  {
    label: 'Product Image Editing — 5 / 10 / 15 Images / Week',
    price: '₹749 – ₹1,899 /Wk',
    service: 'Image & Product Image Editing — Weekly Catalog Sets',
    plan: '5 Images / Week (₹749 /Week)'
  },
  {
    label: 'Content SEO & Weekly Schedule — Title, Description & Hashtags',
    price: '₹849 – ₹1,849 /Wk',
    service: 'Content SEO & Weekly Schedule — Title, Description & Hashtags',
    plan: '3 Content Sets / Week (₹849 /Week)'
  }
];

export const ENGINEERING_PROJECTS = [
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
    id: 'digital-pulse-mern',
    category: 'mern',
    title: 'The Digital Pulse MB — Full-Stack Studio Platform',
    badge: 'MERN + Vercel Serverless',
    summary:
      'Clean full-stack studio & portfolio platform built with React, Vite, Express.js, Mongoose/MongoDB & Vercel Serverless Functions, featuring a live bundle estimator and admin vault.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Vercel'],
    image: '/assets/img/samples/web-landing-sample.jpg',
    github: 'https://github.com/Mayank-Bhandari193/digital-pulse-mb',
    highlight: 'Live Client Platform'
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
    title: 'MERN & Frontend',
    items: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 / CSS3']
  },
  {
    title: 'Backend, DB & Cloud',
    items: ['Mongoose', 'Prisma', 'PostgreSQL', 'MySQL', 'REST APIs', 'Git & GitHub', 'Vercel', 'AWS / Linux']
  },
  {
    title: 'AI, SEO & Creative',
    items: ['Groq LLM & RAG', 'Technical SEO', 'Google Search Console', 'UI/UX Design', 'Graphic & Logo Sets', 'AI Reels & Retouching']
  }
];

export const HOME_FAQS = [
  {
    q: 'Are you available as a Fresher MERN Developer & Freelancer?',
    a: 'Yes! I am an MCA graduate (8.4 CGPA) building production-ready MERN Stack, React, and Next.js websites deployed on GitHub & Vercel — available both for freelance client projects (1–2 hr/day sprint model) and full-time software engineering roles.'
  },
  {
    q: 'How does Weekly Delivery work for creative & SEO retainers?',
    a: 'Once your brief and brand assets are confirmed, all posts, AI reels, catalog images, or Content SEO & Schedules are delivered week by week with clear review checkpoints.'
  },
  {
    q: 'When does the Urgent Priority Charge (+25%) apply?',
    a: 'Standard weekly delivery has zero rush fee. If you need expedited priority turnaround ahead of the regular weekly schedule, a +25% urgent rush surcharge applies.'
  },
  {
    q: 'Are Domain, Hosting & Ad Spend included in Website Plans?',
    a: 'Website builds (1 Page ₹5,999 · 3 Page ₹8,499 · 5 Page MERN ₹11,499) cover UI design, responsive development, Vercel/GitHub deployment setup, and on-page SEO. Domain registration, paid hosting, and ad spend are billed separately as required.'
  },
  {
    q: 'Does Content SEO & Weekly Schedule include video editing?',
    a: 'No. Content SEO & Weekly Schedule plans (₹849–₹1,849/Wk) deliver search-intent Titles, Descriptions, Hashtags, and a Weekly Content Schedule. Video upload/editing is not included, and custom thumbnails carry an extra charge.'
  },
  {
    q: 'How do inquiries work on this MERN website?',
    a: 'When you submit a brief on Contact, it validates cleanly, saves directly to our Express + MongoDB API (/api/inquiries), and gives you a 1-click WhatsApp (+91 9354745077) handoff for instant conversation.'
  }
];
