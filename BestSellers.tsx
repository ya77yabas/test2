import React from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { CornerDownRight, Eye, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

interface BestSellersProps {
  onProductClick: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onViewAllClick: () => void;
}

export default function BestSellers({ onProductClick, onQuickAdd, onViewAllClick }: BestSellersProps) {
  return (
    <section 
      className="bg-[#030303] text-white py-24 px-4 md:px-8 border-t border-white/5 relative overflow-hidden"
      id="best-sellers-section"
    >
      {/* Decorative localized glows */}
      <div className="absolute top-[20%] right-[-10%] w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Header bar aligned with view link */}
        <div className="flex justify-between items-baseline border-b border-white/5 pb-4">
          <h2 
            className="text-xl md:text-2xl font-black tracking-widest uppercase bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            BEST SELLERS
          </h2>
          <button
            onClick={onViewAllClick}
            className="text-[10px] md:text-xs font-mono tracking-[0.2em] text-zinc-400 hover:text-white transition-colors uppercase flex items-center gap-1.5"
          >
            <span>VIEW ALL PRODUCTS</span>
            <CornerDownRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4-Column Grid layout mirroring the mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="group flex flex-col justify-between space-y-4"
              id={`product-card-${product.id}`}
            >
              {/* Product Card Stage */}
              <div 
                className="relative aspect-[3/4] bg-white/5 rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-white/20 transition-all duration-500 flex items-center justify-center p-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)] group-hover:-translate-y-1 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
                onClick={() => onProductClick(product)}
              >
                {/* Generated High-Fashion Model Shot */}
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle dark bottom shadows under text overlay cards */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent pointer-events-none" />

                {/* Mockup's specific text layer inside the image */}
                {product.overlayText && (
                  <div className="relative z-15 pointer-events-none select-none filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] px-4">
                    <p className={`${product.overlayText.style} whitespace-pre-line`}>
                      {product.overlayText.text}
                    </p>
                  </div>
                )}

                {/* Luxury overlay buttons triggered on slide-in hover */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5 space-y-2 z-20">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAdd(product);
                    }}
                    className="w-full py-3 bg-white hover:bg-zinc-200 text-black font-extrabold text-[10px] tracking-widest uppercase rounded-lg flex items-center justify-center gap-1.5 transition-all text-center shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    QUICK ADD TO BAG
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onProductClick(product);
                    }}
                    className="w-full py-3 bg-white/5 hover:bg-white/10 text-white font-extrabold text-[10px] tracking-widest uppercase border border-white/10 rounded-lg flex items-center justify-center gap-1.5 transition-all text-center"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    DEEP LOOK
                  </button>
                </div>
              </div>

              {/* Product Label Detail Line items */}
              <div className="space-y-1 font-sans px-1">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="text-xs md:text-sm font-black tracking-wider text-white uppercase group-hover:text-zinc-300 transition-colors">
                    {product.name}
                  </h3>
                </div>
                <div className="flex justify-between text-xs text-zinc-500 font-mono">
                  <span>{product.price.toFixed(2)} USD</span>
                  <span className="text-zinc-650 font-sans tracking-tight">Sudan Co.</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
