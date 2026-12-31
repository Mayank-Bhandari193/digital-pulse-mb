export const PACKAGE_CATALOG = {
  studio: {
    brand: 'The Digital Pulse MB',
    founder: 'Mayank Bhandari',
    workModel: 'Freelancer Only · 1–2 Hours/Day Per Client Requirement',
    whatsappClient: '919354745077',
    whatsappHiring: '919818939914',
    whatsappPhotoshoot: '919810688624',
    email: 'thedigitalpulsemb@gmail.com'
  },
  weeklyPackages: [
    {
      id: 'graphic-design',
      category: 'posts',
      title: 'Graphic Design — Weekly Social Media Posts',
      tag: 'Weekly Creatives',
      startingPrice: 449,
      unit: '/Week',
      description:
        'Custom branded creatives for Instagram, Facebook, LinkedIn & WhatsApp with dedicated 1–2 hr/day studio delivery.',
      tiers: [
        { label: '3 Posts / Week', price: 449, display: '₹449 /Week' },
        { label: '5 Posts / Week', price: 699, display: '₹699 /Week' },
        { label: '7 Posts / Week', price: 899, display: '₹899 /Week' }
      ],
      note: 'Scheduled weekly delivery · Urgent rush (+25%) applicable.'
    },
    {
      id: 'ai-reels',
      category: 'reels',
      title: 'AI Reels & Video Creation — Weekly Retainer Packs',
      tag: 'Urgent Charge Applicable',
      startingPrice: 699,
      unit: '/Week',
      description:
        'Engaging 15–30 second AI Reels, YouTube Shorts & promo videos with hooks, captions & beat-synced music.',
      tiers: [
        { label: '1 AI Reel / Week', price: 699, display: '₹699 /Week' },
        { label: '2 AI Reels / Week', price: 1299, display: '₹1,299 /Week' },
        { label: '3 AI Reels / Week', price: 1899, display: '₹1,899 /Week' }
      ],
      note: 'Weekly studio delivery · Urgent rush (+25%) applicable.'
    },
    {
      id: 'product-editing',
      category: 'catalog',
      title: 'Image & Product Image Editing — Weekly Catalog Sets',
      tag: 'Catalog Sets',
      startingPrice: 749,
      unit: '/Week',
      description:
        'E-commerce ready product photos with crisp background removal, lighting cleanup & marketplace resizing.',
      tiers: [
        { label: '5 Images / Week', price: 749, display: '₹749 /Week' },
        { label: '10 Images / Week', price: 1349, display: '₹1,349 /Week' },
        { label: '15 Images / Week', price: 1899, display: '₹1,899 /Week' }
      ],
      note: 'Amazon, Flipkart & Meesho ready · Urgent rush (+25%) applicable.'
    },
    {
      id: 'seo-schedule',
      category: 'seo',
      title: 'Content SEO & Weekly Schedule — Title, Description & Hashtags',
      tag: 'SEO & Schedule',
      startingPrice: 849,
      unit: '/Week',
      description:
        'Search-intent Titles, keyword Descriptions, targeted Hashtags & Weekly Content Schedule (no video upload/editing).',
      tiers: [
        { label: '3 Content Sets / Week', price: 849, display: '₹849 /Week' },
        { label: '5 Content Sets / Week', price: 1349, display: '₹1,349 /Week' },
        { label: '7 Content Sets / Week', price: 1849, display: '₹1,849 /Week' }
      ],
      note: 'Video upload & editing not included · Thumbnails extra · Urgent (+25%) applicable.'
    },
    {
      id: 'logo-sets',
      category: 'logos',
      title: 'Logo Sets (10 / 20 / 30 Concept Set)',
      tag: 'Brand Identity',
      startingPrice: 1499,
      unit: '/Set',
      description:
        'Curated multi-concept logo packs with clean typography, scalable exports & social-ready brand variations.',
      tiers: [
        { label: '10 Logo Set', price: 1499, display: '₹1,499 /Set' },
        { label: '20 Logo Set', price: 2299, display: '₹2,299 /Set' },
        { label: '30 Logo Set', price: 3199, display: '₹3,199 /Set' }
      ],
      note: 'One-time brand set · Urgent rush (+25%) applicable.'
    }
  ],
  websitePlans: [
    {
      id: 'web-1page',
      tag: 'Basic Website',
      title: '1 Page Website',
      price: 5999,
      displayPrice: '₹5,999',
      cycle: '/ One-Time Build',
      summary: 'High-converting single-page portfolio or business landing page.',
      popular: false,
      features: [
        'Modern dark-luxury or clean light UI design',
        '100% mobile & tablet responsive layout',
        'SEO-friendly structure & WhatsApp lead CTA',
        'Fast React / HTML5 build deployed on Vercel'
      ]
    },
    {
      id: 'web-3page',
      tag: 'Standard Website',
      title: '3 Page Website',
      price: 8499,
      displayPrice: '₹8,499',
      cycle: '/ One-Time Build',
      summary: 'Multi-page business showcase built to earn local & online client trust.',
      popular: true,
      features: [
        '3 custom-designed pages (Home, Services, Contact)',
        'Business-ready inquiry & WhatsApp booking forms',
        'Responsive desktop & mobile navigation',
        'On-page SEO tags, sitemap & Google Maps ready'
      ]
    },
    {
      id: 'web-5page',
      tag: 'Premium / MERN',
      title: '5 Page Dynamic / MERN Website',
      price: 11499,
      displayPrice: '₹11,499',
      cycle: '/ One-Time Build',
      summary: 'Full brand & catalog experience with React UI, Express API & MongoDB ready.',
      popular: false,
      features: [
        '5 custom pages + interactive UI components',
        'MongoDB / Express API contact or catalog backend',
        'Advanced SEO optimization & Core Web Vitals tuning',
        'GitHub repo + Vercel production deployment setup'
      ]
    }
  ]
};
