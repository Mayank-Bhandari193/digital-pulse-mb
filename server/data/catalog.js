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
      id: 'logo-sets',
      category: 'logos',
      title: 'Advanced Level Logo Sets (5 Set / 10 Set)',
      tag: 'Advanced Identity',
      startingPrice: 3999,
      unit: '/Set',
      description:
        'Agency-grade custom logo architecture with vector SVG/PDF exports, monochrome/color lockups, 3D mockups & brand palette guide.',
      tiers: [
        { label: '5 Advanced Logo Set', price: 3999, display: '₹3,999 /Set' },
        { label: '10 Advanced Logo Set (Brand Kit)', price: 6999, display: '₹6,999 /Set' }
      ],
      note: 'Competitor agencies charge ₹8,000–₹20,000 · Urgent rush (+25%) applicable.'
    },
    {
      id: 'photo-album-3d',
      category: 'creativity',
      title: 'Interactive 3D Digital Photo Album (5 / 10 / 15 Pages)',
      tag: '3D Flipbook Album',
      startingPrice: 2499,
      unit: '/Album',
      description:
        'Online 3D page-flip photo album with QR code sharing, chapter navigation, background audio & mobile swipe — built for weddings, events & product lookbooks.',
      tiers: [
        { label: '5-Page 3D Photo Album', price: 2499, display: '₹2,499 /Album' },
        { label: '10-Page 3D Photo Album (Music + QR)', price: 4499, display: '₹4,499 /Album' },
        { label: '15-Page Luxury 3D Photo Album', price: 6999, display: '₹6,999 /Album' }
      ],
      note: 'Hosted live with shareable QR link · Custom domain extra · Urgent (+25%) applicable.'
    },
    {
      id: 'seo-schedule',
      category: 'seo',
      title: 'SEO Strategy & Weekly Content Schedule',
      tag: 'Search Growth',
      startingPrice: 999,
      unit: '/Week',
      description:
        'Keyword-researched Titles, SEO Descriptions, high-reach Hashtag clusters & Weekly Content Schedule (no video upload/editing).',
      tiers: [
        { label: '3 SEO Content Sets / Week', price: 999, display: '₹999 /Week' },
        { label: '5 SEO Content Sets / Week', price: 1599, display: '₹1,599 /Week' },
        { label: '7 SEO Content Sets / Week', price: 2199, display: '₹2,199 /Week' }
      ],
      note: 'Competitors charge ₹8,000–₹15,000/mo · Video editing not included · Thumbnails extra.'
    },
    {
      id: 'ai-reels',
      category: 'reels',
      title: 'AI Reels & 3D Motion Video Creation',
      tag: 'High-Retention Video',
      startingPrice: 799,
      unit: '/Week',
      description:
        'Scroll-stopping 15–30s vertical AI Reels, YouTube Shorts & kinetic product videos with hooks, voice/captions & beat sync.',
      tiers: [
        { label: '1 AI Reel / Video per Week', price: 799, display: '₹799 /Week' },
        { label: '2 AI Reels / Videos per Week', price: 1499, display: '₹1,499 /Week' },
        { label: '3 AI Reels / Videos per Week', price: 2199, display: '₹2,199 /Week' }
      ],
      note: 'Weekly delivery · Urgent rush (+25%) applicable.'
    },
    {
      id: 'graphic-design',
      category: 'posts',
      title: 'Graphic Design — Weekly Social Media Posts',
      tag: 'Weekly Creatives',
      startingPrice: 599,
      unit: '/Week',
      description:
        'High-converting brand creatives for Instagram, LinkedIn, Facebook & WhatsApp campaigns tailored to your industry.',
      tiers: [
        { label: '3 Posts / Week', price: 599, display: '₹599 /Week' },
        { label: '5 Posts / Week', price: 899, display: '₹899 /Week' },
        { label: '7 Posts / Week', price: 1199, display: '₹1,199 /Week' }
      ],
      note: 'Scheduled weekly delivery · Urgent rush (+25%) applicable.'
    },
    {
      id: 'product-editing',
      category: 'catalog',
      title: 'Image & Product Editing — Weekly Catalog Sets',
      tag: 'Catalog Sets',
      startingPrice: 749,
      unit: '/Week',
      description:
        'E-commerce ready product photos with crisp background removal, studio shadow & lighting cleanup for Amazon/Flipkart.',
      tiers: [
        { label: '5 Images / Week', price: 749, display: '₹749 /Week' },
        { label: '10 Images / Week', price: 1349, display: '₹1,349 /Week' },
        { label: '15 Images / Week', price: 1899, display: '₹1,899 /Week' }
      ],
      note: 'Marketplace-ready sizing · Urgent rush (+25%) applicable.'
    },
    {
      id: 'creative-addons',
      category: 'creativity',
      title: 'Creative Add-Ons — E-Invites, QR Menu & Lookbooks',
      tag: 'Minimum Profitable',
      startingPrice: 1499,
      unit: '/Pack',
      description:
        'High-ROI digital creations: animated 3D E-Invites, Smart QR restaurant/business menus & interactive product lookbooks.',
      tiers: [
        { label: '3D Digital E-Invite / Motion Card', price: 1499, display: '₹1,499 /Invite' },
        { label: 'Smart QR Digital Menu / Bio Card', price: 2499, display: '₹2,499 /Set' },
        { label: '3D Product Lookbook Page', price: 14999, display: '₹14,999 /Build' }
      ],
      note: 'Profitable direct delivery · Domain/hosting & urgent rush (+25%) extra.'
    }
  ],
  websitePlans: [
    {
      id: 'web-landing',
      tag: 'Starter Business',
      title: 'Business Landing Website (1–3 Pages)',
      price: 14999,
      competitorPrice: '₹22,000 – ₹35,000',
      displayPrice: '₹14,999',
      cycle: '/ One-Time Build',
      summary: 'High-conversion business website built for fast launch and local brand trust.',
      popular: false,
      features: [
        '1–3 custom-designed responsive pages',
        'Mobile-first UI, WhatsApp & Call integration',
        'On-page SEO tags, sitemap & fast loading',
        'Vercel deployment (Domain/Hosting/Maintenance extra)'
      ]
    },
    {
      id: 'web-growth',
      tag: 'Growth Website',
      title: 'Multi-Page Growth Website (5–7 Pages)',
      price: 24999,
      competitorPrice: '₹40,000 – ₹65,000',
      displayPrice: '₹24,999',
      cycle: '/ One-Time Build',
      summary: 'Complete company & service showcase with interactive sliders, galleries & SEO structure.',
      popular: false,
      features: [
        '5–7 custom pages + interactive product/service filters',
        'Google My Business & technical SEO foundation',
        'Lead inquiry forms ready for CRM/WhatsApp',
        'Hosting, domain & monthly maintenance billed as needed'
      ]
    },
    {
      id: 'web-mern-advanced',
      tag: 'Advanced MERN Stack',
      title: 'Advanced MERN Stack Website',
      price: 49999,
      competitorPrice: '₹85,000 – ₹1,50,000',
      displayPrice: '₹49,999',
      cycle: '/ Full-Stack Build',
      summary: 'Production MongoDB, Express.js, React & Node.js platform with Admin Dashboard, REST APIs & Lead System.',
      popular: false,
      features: [
        'Full MERN architecture (MongoDB + Express + React + Node)',
        'Protected Admin Vault / CMS & dynamic API endpoints',
        'Role-ready auth, scalable database schemas & SEO',
        'Cloud hosting, lead automation & AMC billed per requirement'
      ]
    },
    {
      id: 'web-3d-flagship',
      tag: '3D Flagship Studio',
      title: '3D Animation Website',
      price: 100000,
      competitorPrice: '₹1,80,000 – ₹3,50,000+',
      displayPrice: '₹1,00,000',
      cycle: '/ Complete 3D Build',
      summary:
        'Bespoke luxury 3D animated website with interactive WebGL/3D scenes, 3D Photo Album, MERN backend & brand storytelling.',
      popular: true,
      features: [
        'Custom interactive 3D scenes, particle meshes & 3D stages',
        '60fps scroll choreography + 3D Digital Album integration',
        'Full MERN Stack backend (MongoDB + Express + Admin CMS)',
        'Enterprise Vercel setup (Domain, Hosting & AMC extra)'
      ]
    }
  ],
  extraCharges: [
    {
      title: 'Website Maintenance & Care (AMC)',
      price: '₹2,500 – ₹6,000 / Month',
      detail: 'Monthly bug fixes, UI updates, uptime monitoring, performance checks & content refreshes.'
    },
    {
      title: 'Domain & Cloud Hosting Setup',
      price: 'Extra As Per Requirement',
      detail: 'Domain registration (~₹1,000–₹2,000/yr), Vercel Pro, VPS, or MongoDB Atlas scaled to traffic.'
    },
    {
      title: 'Lead Capture, CRM & Ad Tracking',
      price: '₹3,500+ One-Time',
      detail: 'Automated email/WhatsApp lead alerts, CRM webhooks, Meta Pixel & Google Analytics conversion setup.'
    },
    {
      title: 'Urgent Priority Rush Delivery',
      price: '+25% Surcharge',
      detail: 'Expedited priority delivery ahead of regular sprint schedules across websites & weekly retainers.'
    }
  ],
  competitorComparison: [
    {
      service: 'Business Website (1–3 Pages)',
      competitor: '₹22,000 – ₹35,000',
      ourPrice: '₹14,999',
      advantage: 'Direct engineer delivery, faster Vercel speed'
    },
    {
      service: 'Advanced MERN Stack Web App',
      competitor: '₹85,000 – ₹1,50,000',
      ourPrice: '₹49,999',
      advantage: 'Full MongoDB + Express + React + Admin CMS'
    },
    {
      service: '3D Interactive Animation Website',
      competitor: '₹1,80,000 – ₹3,50,000+',
      ourPrice: '₹1,00,000',
      advantage: 'Custom 3D WebGL/Canvas + MERN + 3D Album'
    },
    {
      service: 'Advanced Logo Pack (5 / 10 Sets)',
      competitor: '₹8,000 – ₹20,000',
      ourPrice: '₹3,999 / ₹6,999',
      advantage: 'Vector exports, brand palette & 3D mockups'
    },
    {
      service: '3D Photo Album (5 / 10 / 15 Pages)',
      competitor: '₹6,000 – ₹15,000',
      ourPrice: '₹2,499 – ₹6,999',
      advantage: 'Live QR link, music & mobile 3D page flip'
    },
    {
      service: 'Monthly Maintenance + Lead Setup',
      competitor: '₹5,000 – ₹12,000 / Mo',
      ourPrice: '₹2,500+/Mo · Lead ₹3,500+',
      advantage: 'Pay only for exact client requirements'
    }
  ]
};
