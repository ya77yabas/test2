import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'onyx-silk-durag',
    name: 'ONYX SILK DURAG',
    tagline: 'Lustrous Silk Compression Crown',
    price: 45,
    image: '/src/assets/images/burgundy_durag_1781002495720.png',
    overlayText: {
      text: 'Burgundy\nDurag',
      style: 'font-serif text-3xl font-extrabold text-[#d11149] tracking-wider leading-none text-center'
    },
    category: 'durags',
    description: 'Designed for immaculate wave pattern compression and unmatched surface shine. Fabricated in heavy-weight, triple-stitch premium silk formulation that acts as an insulation tier for hair care, while maintaining breathable comfort.',
    features: [
      'Ultra-compressible elastic satin double-lining',
      'Wide-band double tails for comfortable structural support',
      'Anti-frizz moisture locking engineering',
      'Raw luxury burgundy dye selection'
    ],
    colors: [
      { name: 'Onyx Black', hex: '#0f0f10' },
      { name: 'Burgundy Rose', hex: '#d11149' },
      { name: 'Royal Violet', hex: '#5828c4' }
    ],
    inStock: true
  },
  {
    id: 'wave-logo-beanie',
    name: 'WAVE LOGO BEANIE',
    tagline: 'Heavyweight Custom Puff Beanie',
    price: 35,
    image: '/src/assets/images/purple_durag_1781002511174.png',
    overlayText: {
      text: 'Purple\nDurag',
      style: 'font-serif text-3xl font-extrabold text-[#5828c4] tracking-wide leading-none text-center'
    },
    category: 'beanies',
    description: 'A heavyweight dual-layered rib-knitted beanie designed for cold insulation and structured street profiles. Adorned with 3D high-density embroidery honoring Afro Wave modern geometry.',
    features: [
      'Fine heavyweight premium acrylic weave construction',
      '3D raised puff lock embroidery',
      'Adjustable fold-over cuff thickness',
      'Optimal form persistence after multi-wash'
    ],
    colors: [
      { name: 'Deep Purple', hex: '#411985' },
      { name: 'Slate Gray', hex: '#4a5568' },
      { name: 'Midnight Blue', hex: '#1a202c' }
    ],
    inStock: true
  },
  {
    id: 'tech-linen-face-mask',
    name: 'TECH-LINEN FACE MASK',
    tagline: 'Anti-Pollution Utility Mask',
    price: 25,
    image: '/src/assets/images/tech_face_mask_1781002525703.png',
    overlayText: {
      text: 'Tech\nMask',
      style: 'font-mono text-2xl font-bold text-white uppercase tracking-widest text-center opacity-95'
    },
    category: 'masks',
    description: 'An ergonomic multi-panel utility face mask equipped with dual filter insert pockets and dynamic length-adjustable reflective tension cords. Melds modern military utility with clean minimalist aesthetics.',
    features: [
      'Industrial grade tech-linen breathable mesh outer',
      'Dual active PM2.5 charcoal filter integration',
      'High-contrast reflective paracord security fitment',
      'Engineered structure maintains nose bridge spacing'
    ],
    colors: [
      { name: 'Digital White', hex: '#f7fafc' },
      { name: 'Stealth Black', hex: '#111827' }
    ],
    inStock: true
  },
  {
    id: 'sudanese-heritage-wrap',
    name: 'SUDANESE HERITAGE WRAP',
    tagline: 'Premium Geometric Cultural Wrap',
    price: 55,
    image: '/src/assets/images/sudanese_heritage_wrap_1781002539800.png',
    overlayText: {
      text: 'Sudan\nHeritage',
      style: 'font-sans font-black text-2xl text-cyan-200 tracking-wider text-center drop-shadow-lg'
    },
    category: 'durags',
    description: 'A structural headwrap displaying hand-curated geographic lines reminiscent of historic Sudanese weaves. Woven with organic long-staple cotton fibers that breathe natively and adapt to custom drapery forms.',
    features: [
      '100% fine cotton weave with native breathing slots',
      'Traditional geometric design pattern details',
      'Generous width for versatile styling setups',
      'Reinforced raw edges for premium framing longevity'
    ],
    colors: [
      { name: 'Alabaster Geo', hex: '#e2e8f0' },
      { name: 'Obsidian Ink', hex: '#020617' }
    ],
    inStock: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'review-1',
    rating: 5,
    text: '"The quality of the silk durag is unmatched. It feels like a piece of heritage and modern luxury combined. Truly a crown for the culture."',
    author: 'AMNA R.',
    role: 'CREATIVE DIRECTOR'
  },
  {
    id: 'review-2',
    rating: 5,
    text: '"Finally, a brand that represents the Sudanese aesthetic with such precision. The Onyx Beanie has become my daily essential. The fit is perfect."',
    author: 'IDRIS K.',
    role: 'STREETWEAR COLLECTOR'
  },
  {
    id: 'review-3',
    rating: 5,
    text: '"Minimalist, bold, and high-quality. Afro Waves isn\'t just selling accessories; they\'re curating an identity. The packaging alone is a work of art."',
    author: 'MALIK S.',
    role: 'VISUAL ARTIST'
  }
];

export const INSTAGRAM_POSTS = [
  '/src/assets/images/hero_streetwear_models_1781002480908.png',
  '/src/assets/images/category_styling_wrap_1781002554465.png',
  '/src/assets/images/streetwear_alleyway_models_1781002575353.png'
];
