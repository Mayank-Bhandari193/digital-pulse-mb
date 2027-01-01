export const PACKAGE_CATALOG = {
  studio: {
    brand: 'The Digital Pulse MB',
    founder: 'Mayank Bhandari',
    workModel: 'Freelancer & Full-Stack 3D Studio · 1–2 Hours/Day Sprint Model',
    whatsappClient: '919354745077',
    whatsappHiring: '919818939914',
    whatsappPhotoshoot: '919810688624',
    email: 'thedigitalpulsemb@gmail.com'
  },
  weeklyPackages: [
    {
      id: 'photo-album-3d',
      category: 'creativity',
      title: 'Interactive 3D Digital Photo Album',
      tag: 'High-Margin Special',
      startingPrice: 2499,
      unit: '/Album',
      description:
        'Shareable 3D page-flip digital photo album hosted online with QR code, chapter tabs, background music & mobile swipe — ideal for weddings, events & brand lookbooks.',
      tiers: [
        { label: 'Essential Album (25 Photos · 3D Flip)', price: 2499, display: '₹2,499 /Album' },
        { label: 'Signature Album (60 Photos · Music + Chapters)', price: 4999, display: '₹4,999 /Album' },
        { label: 'Luxury Event Album (120+ Photos · Custom Domain)', price: 8999, display: '₹8,999 /Album' }
      ],
      note: 'Hosted live with QR link · Profitable studio craft · Urgent rush (+25%) applicable.'
    },
    {
      id: 'creative-addons',
      category: 'creativity',
      title: 'Creative Add-Ons — E-Invites, QR Menu & Lookbooks',
      tag: 'Minimum Profitable',
      startingPrice: 999,
      unit: '/Pack',
      description:
        'Smart digital creations built for quick client turnaround and high ROI: animated 3D E-Invites, interactive QR menus/bio-cards, YouTube thumbnail packs & carousels.',
      tiers: [
        { label: 'Digital E-Invite / Motion Card', price: 999, display: '₹999 /Invite' },
        { label: 'Smart QR Digital Menu / Bio Card', price: 1999, display: '₹1,999 /Set' },
        { label: '3D Product Lookbook Showcase', price: 14999, display: '₹14,999 /Build' }
      ],
      note: 'Clean minimum pricing with dedicated QA · Urgent priority (+25%) applicable.'
    },
    {
      id: 'graphic-design',
      category: 'posts',
      title: 'Graphic Design — Weekly Social Media Posts',
      tag: 'Weekly Creatives',
      startingPrice: 449,
      unit: '/Week',
      description:
        'Custom branded creatives for Instagram, Facebook, LinkedIn & WhatsApp with dedicated studio delivery.',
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
      title: 'AI Reels & 3D Motion Shorts — Weekly Retainers',
      tag: 'Urgent Charge Applicable',
      startingPrice: 699,
      unit: '/Week',
      description:
        'Engaging 15–30 second AI Reels, YouTube Shorts & kinetic promo videos with hooks, captions & beat-synced music.',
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
      tag: 'Starter Website',
      title: '1 Page Website',
      price: 5999,
      displayPrice: '₹5,999',
      cycle: '/ One-Time Build',
      summary: 'Clean single-page landing website or personal portfolio built for quick launch.',
      popular: false,
      features: [
        'Modern dark or clean light responsive UI',
        '100% mobile & tablet optimized layout',
        'SEO-friendly structure & WhatsApp CTA',
        'Fast React / HTML5 build deployed on Vercel'
      ]
    },
    {
      id: 'web-3page',
      tag: 'Business Standard',
      title: '3 Page Website',
      price: 8499,
      displayPrice: '₹8,499',
      cycle: '/ One-Time Build',
      summary: 'Multi-page business showcase engineered to earn local & online client trust.',
      popular: false,
      features: [
        '3 custom-designed pages (Home, Services, Contact)',
        'Business inquiry & WhatsApp booking forms',
        'Responsive desktop & mobile navigation',
        'On-page SEO tags, sitemap & Google Maps ready'
      ]
    },
    {
      id: 'web-5page',
      tag: 'MERN Full-Stack',
      title: '5 Page Dynamic MERN Website',
      price: 11499,
      displayPrice: '₹11,499',
      cycle: '/ One-Time Build',
      summary: 'Full brand & catalog experience with React UI, Express API & MongoDB database.',
      popular: false,
      features: [
        '5 custom pages + interactive UI components',
        'MongoDB + Express API lead/catalog backend',
        'Core Web Vitals speed tuning & SEO schema',
        'GitHub repository + Vercel production setup'
      ]
    },
    {
      id: 'web-3d-flagship',
      tag: '3D Flagship Studio',
      title: '3D Animation Website',
      price: 100000,
      displayPrice: '₹1,00,000',
      cycle: '/ Complete 3D Build',
      summary:
        'Bespoke luxury 3D animated website with interactive WebGL/3D scenes, scroll choreography, MERN backend & custom brand storytelling.',
      popular: true,
      features: [
        'Custom interactive 3D scenes, WebGL particles & 3D product/cube stages',
        '60fps scroll-driven animations & interactive 3D Photo/Portfolio Album',
        'Full MERN Stack backend (MongoDB + Express + Admin CMS)',
        'Priority architecture, custom SEO, GitHub & Vercel enterprise setup'
      ]
    }
  ]
};
