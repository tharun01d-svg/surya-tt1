import { PortfolioItem, TrustStat, ProcessStep, FeatureCard, Testimonial, FAQItem } from './types';

// Let's reference the exact generated image paths
export const IMAGES = {
  hero: '/src/assets/images/studio_hero_tattoo_1781263628054.jpg',
  portrait: '/src/assets/images/regenerated_image_1781266372632.png',
  interior: '/src/assets/images/studio_interior_1781263660777.jpg',
  realism: '/src/assets/images/tattoo_black_grey_realism_1781263681618.jpg',
  fineLine: '/src/assets/images/tattoo_fine_line_art_1781263698621.jpg',
};

// Portfolio Items
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'The Divine Realism',
    category: 'Realism',
    image: '/src/assets/images/regenerated_image_1781269727741.png',
    client: 'Alexander V.',
    artist: 'Surya',
    size: 'Full Sleeve',
    hours: 24,
  },
  {
    id: 'p2',
    title: 'Sacred Story Botanicals',
    category: 'Fine Line',
    image: '/src/assets/images/regenerated_image_1781269732376.png',
    client: 'Evelyn K.',
    artist: 'Surya Tattoo Team',
    size: 'Forearm Wrap',
    hours: 8,
  },
  {
    id: 'p3',
    title: 'Nostalgic Shadow Portrait',
    category: 'Black & Grey',
    image: '/src/assets/images/regenerated_image_1781269736869.png',
    client: 'Christian M.',
    artist: 'Surya',
    size: 'Chest Piece',
    hours: 16,
  },
  {
    id: 'p4',
    title: 'The Storyteller Phoenix',
    category: 'Custom Art',
    image: '/src/assets/images/regenerated_image_1781269741939.png',
    client: 'Dione S.',
    artist: 'Surya Tattoo Team',
    size: 'Thigh Piece',
    hours: 12,
  },
  {
    id: 'p5',
    title: 'Traditional Karnataka Spirit',
    category: 'Traditional',
    image: '/src/assets/images/regenerated_image_1781269747276.png',
    client: 'Arthur L.',
    artist: 'Surya Tattoo Team',
    size: 'Shoulder Piece',
    hours: 10,
  },
  {
    id: 'p6',
    title: 'Ethereal Geometry',
    category: 'Fine Line',
    image: '/src/assets/images/regenerated_image_1781269752132.png',
    client: 'Selena P.',
    artist: 'Surya',
    size: 'Ribcage Panel',
    hours: 6,
  }
];

// Trust Stats
export const TRUST_STATS: TrustStat[] = [
  {
    value: '18+',
    label: 'Years of Experience',
    description: 'Mastery in tattooing and custom fine arts since our founding in 2008.'
  },
  {
    value: '5,000+',
    label: 'Happy Clients',
    description: 'A dedicated following that values luxury craftsmanship and trust.'
  },
  {
    value: '8,500+',
    label: 'Custom Designs Created',
    description: 'Every project is built from scratch. We never duplicate artwork.'
  },
  {
    value: '4.98',
    label: 'Highest Rated Studio',
    description: 'Recognized for "Best Professional Tattoo Artist in Karnataka" by Blindwink.'
  }
];

// The Process Steps
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    description: 'A private one-on-one session at our lounge or over video call to discuss your creative vision, spacing, and personal meaning.',
    details: [
      'Visual research and references review',
      'Anatomy flow mapping and placement selection',
      'Preliminary budget and session estimations'
    ]
  },
  {
    number: '02',
    title: 'Custom Design',
    description: 'Our artists paint a bespoke concept draft customized completely for your body, ensuring the composition complements your natural muscle flow.',
    details: [
      'Two revision rounds to perfect the composition',
      'Strict canvas blueprinting to fit your exact measurements',
      'Final high-definition artwork sign-off'
    ]
  },
  {
    number: '03',
    title: 'Tattoo Session',
    description: 'The creative execution in our luxurious, private workstations, using premium certified vegan inks and medical-grade sterilization.',
    details: [
      'Individually sealed, single-use high precision needles',
      'Complimentary top-tier sensory comfort list',
      'Artistic execution with minimal skin trauma'
    ]
  },
  {
    number: '04',
    title: 'Aftercare Support',
    description: 'A custom-printed medical healing shield and comprehensive step-by-step guidance to ensure brilliant ink longevity.',
    details: [
      'Luxury botanical aftercare ointment pack',
      '72-hour and 3-week digital healing check-ins',
      'Complimentary lifelong touch-up policy'
    ]
  }
];

// Features / Why Choose Us
export const FEATURE_CARDS: FeatureCard[] = [
  {
    id: 'f1',
    title: 'Custom Artwork Only',
    description: 'We believe your skin deserves an original story. We do not copy other artists\' work or look up templates from flash catalogs. Every line is hand-designed for you.'
  },
  {
    id: 'f2',
    title: 'Sterile Environment',
    description: 'Exceeding hospital-grade health and safety codes. We run an autoclave-sterile studio, employing single-use components and multi-stage sanitization routines.'
  },
  {
    id: 'f3',
    title: 'Experienced Artists',
    description: 'Our award-winning artists are globally recognized masters representing specialized styles—from micro-realism and fine botanicals to bold custom arts.'
  },
  {
    id: 'f4',
    title: 'Premium Equipment',
    description: 'Utilizing state-of-the-art German and Swiss engineered rotary machines to ensure maximum precision, near-silent operation, and expedited skin healing.'
  },
  {
    id: 'f5',
    title: 'Personalized Designs',
    description: 'We map out design shapes dynamically using high-fidelity digital stencils aligned with your body layout, maximizing the visual harmony.'
  },
  {
    id: 'f6',
    title: 'Long-lasting Results',
    description: 'By carefully monitoring puncture depths and applying top-tier organic raw pigments, we guarantee crisp definitions and lasting saturated contrast.'
  }
];

// Testimonials
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Victoria Sterling',
    tattooCategory: 'Fine Line Botanical',
    quote: 'Surya Tattoo is a absolute sanctuary. Surya and his team did my entire sleeve, and the experience was reminiscent of an elite high-end luxury resort. Quiet machines, beautiful storytelling art, and flawless healing.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
    tattooImage: IMAGES.fineLine
  },
  {
    id: 't2',
    clientName: 'Garrison Finch',
    tattooCategory: 'Classical Realism',
    quote: 'Absolute masters of the craft. Surya took my personal abstract memories and crafted an award-winning storytelling masterpiece on my skin. The booking clarity, clinical sterile standards, and precision of Tattoo Daddy are unmatched.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    tattooImage: IMAGES.realism
  },
  {
    id: 't3',
    clientName: 'Katarina Dubois',
    tattooCategory: 'Micro-Fine Geometry',
    quote: 'The level of artistry and professionalism at Surya Tattoo (Tattoo Daddy) is extraordinary. No loud distractions, no typical tattoo studio clutter. Just pure artistic devotion, clean custom craft, and world-class hospitality.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    tattooImage: IMAGES.hero
  }
];

// Studio Experiences (Showcase images for Stations & Interior)
export const STUDIO_EXPERIENCES = [
  {
    id: 'se1',
    title: 'Elite Workstations',
    description: 'Architectural privacy panels, bespoke custom gold task lighting, and fully ergonomic medical-grade sterile leather loungers.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'se2',
    title: 'The Lounge & Gallery',
    description: 'A serene waiting sanctuary mirroring high-end art galleries, offering custom curation, premium tea, and comfortable leather seating.',
    image: IMAGES.interior
  },
  {
    id: 'se3',
    title: 'Sterilization Lab',
    description: 'A transparent, surgical-grade glass lab equipped with advanced indicator autoclaves ensuring absolute safety and flawless hygiene.',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop'
  }
];

// FAQ Items
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Does tattooing hurt?',
    answer: 'Pain scales vary by individual and placement, but our ultra-precise rotary machines and highly advanced fluid techniques minimize skin trauma significantly.',
    details: 'Our artists complete extensive training in skin tensioning, which reduces pain and promotes rapid healing. For highly sensitive areas, we provide specialized botanical soothing options to optimize your comfort.'
  },
  {
    id: 'faq2',
    question: 'How should I prepare for my session?',
    answer: 'Ensure you are well-rested, fully hydrated, and have eaten a substantial meal 2-3 hours prior. Avoid direct sun exposure and alcohol for 24 hours.',
    details: 'We recommend wearing comfortable, loose clothing that allows easy access to the location being tattooed. Bring personal headphones or reading material if you prefer to unwind silently during the creative session.'
  },
  {
    id: 'faq3',
    question: 'How much does a custom design cost?',
    answer: 'Pricing is reflection-based, depending entirely on size, complexity, details, and placement. We operate on project quotes or clear hourly rates ranging from $250 - $400/hr.',
    details: 'During your custom consultation, we provide a transparent quote covering your design research, stencil blueprints, and future touch-ups. Booking requires a secure reservation deposit that holds your date.'
  },
  {
    id: 'faq4',
    question: 'How long does the healing process take?',
    answer: 'Initial surface-level skin healing takes 7 to 14 days, while full cellular layers require 4 to 6 weeks to regenerate completely.',
    details: 'We apply a premium sterile medical-grade healing shield (second-skin wrap) which stays on for your first 3-5 days. After removal, a simple regime of daily delicate washing and our natural botanical ointment is all you’ll need.'
  },
  {
    id: 'faq5',
    question: 'Do you offer custom designs from scratch?',
    answer: 'Yes, exclusively. We never tattoo pre-existing designs from catalogs, Pinterest, or other artists. Every piece is an elite custom commission prepared for you.',
    details: 'The artist works hand-in-hand with you to compose a custom stencil that contours your body muscles beautifully. We refine the digital stencils until they are absolutely flawless to your senses.'
  }
];
