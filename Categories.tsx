import React, { useState } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CategoriesProps {
  onQuickAdd: (product: Product) => void;
  onProductClick: (product: Product) => void;
  onViewAllClick?: () => void;
}

type CategoryType = 'beanies' | 'durags' | 'masks';

export default function Categories({ onQuickAdd, onProductClick, onViewAllClick }: CategoriesProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('beanies');

  // Interactive categories references
  const categoriesList: { id: CategoryType; label: string; image: string; quote: string }[] = [
    {
      id: 'beanies',
      label: 'BEANIES',
      image: '/src/assets/images/purple_durag_1781002511174.png',
      quote: 'Puff stitched heavyweight knits honoring northern desert desert thermal requirements.'
    },
    {
      id: 'durags',
      label: 'DURAGS',
      image: '/src/assets/images/category_styling_wrap_1781002554465.png', // Main styling photo from mockup
      quote: 'Heavy silk compression tiers mapped directly with geometric cultural patterns.'
    },
    {
      id: 'masks',
      label: 'MASKS',
      image: '/src/assets/images/tech_face_mask_1781002525703.png',
      quote: 'Tech-linen security filtration masks built to map modern urban architecture.'
    }
  ];

  const currentCategoryObj = categoriesList.find((c) => c.id === activeCategory)!;
  const filteredProducts = PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section 
      className="bg-[#030303] text-white py-24 px-4 md:px-8 border-t border-white/5 relative overflow-hidden"
      id="categories-section"
    >
      {/* Immersive UI decorative background ambient blur glow */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Stacked category selector headers */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-2">
            <span className="text-xs md:text-sm font-semibold tracking-[0.2em] text-blue-400 uppercase block font-mono">
              CATEGORIES
            </span>
          </div>

          {/* Large display titles stacked vertically */}
          <div className="flex flex-col gap-4 font-black">
            {categoriesList.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`text-left text-4xl md:text-6xl tracking-wide font-black uppercase transition-all duration-300 relative group cursor-pointer ${
                    isActive 
                      ? 'text-white scale-102 pl-3 border-l-4 border-blue-500' 
                      : 'text-white/40 hover:text-white/80 pl-0'
                  }`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Interactive Category Details / Slogan quote */}
          <div className="h-20 max-w-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.25 }}
                className="space-y-2"
              >
                <p className="text-xs md:text-sm text-white/50 leading-relaxed italic">
                  "{currentCategoryObj.quote}"
                </p>
                <span className="text-[10px] font-mono tracking-widest text-[#5828c4] uppercase font-bold">
                  SUDAN WAVE ACCESSORIES
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column: Dynamic image and quick accessory grid preview */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Category Image Block aligned precisely like mockup */}
          <div className="md:col-span-8 relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center bg-white/5">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeCategory}
                src={currentCategoryObj.image}
                alt={currentCategoryObj.label}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 0.9, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 space-y-1 z-10">
              <span className="text-[9px] text-blue-400 tracking-widest font-black uppercase font-mono">FEATURED CATEGORY PREVIEW</span>
              <p className="text-lg font-bold tracking-widest uppercase">{currentCategoryObj.label}</p>
            </div>
          </div>

          {/* Mini active category quickshop drawer panel */}
          <div className="md:col-span-4 bg-white/5 p-4 rounded-3xl border border-white/10 flex flex-col justify-between space-y-4 backdrop-blur-md shadow-xl">
            <div>
              <h4 className="text-[10px] font-bold text-zinc-400 tracking-widest uppercase mb-3 font-mono">Active Products</h4>
              <div className="space-y-3">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => onProductClick(p)}
                    className="flex items-center gap-3 p-2 bg-[#030303]/60 hover:bg-[#030303]/90 rounded-xl cursor-pointer transition-all border border-white/5 hover:border-white/10"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 object-cover rounded bg-zinc-950 border border-white/10 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] text-white font-bold tracking-wider truncate">{p.name}</p>
                      <span className="text-[9px] text-zinc-500 font-mono">${p.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onViewAllClick ? onViewAllClick() : onProductClick(filteredProducts[0] || PRODUCTS[0])}
              className="w-full py-2.5 bg-white text-black hover:bg-zinc-200 font-bold text-[10px] tracking-widest uppercase rounded-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.25)]"
            >
              EXPLORE MORE
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
