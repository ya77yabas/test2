import React, { useState } from 'react';
import { Product } from '../types';
import { X, Plus, Minus, ShoppingBag, ShieldCheck, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number, color: string) => void;
}

export default function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [isWished, setIsWished] = useState(false);

  React.useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedColor(product.colors?.[0]?.name || '');
    }
  }, [product]);

  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="product-modal-root">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ scale: 0.95, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 15, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="relative bg-zinc-950 border border-zinc-800 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-20 p-2 text-zinc-400 hover:text-white bg-black/50 hover:bg-zinc-800 rounded-full transition-colors"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Interactive Media Stage */}
          <div className="relative bg-zinc-900 border-r border-zinc-800/80 flex items-center justify-center p-6 h-[300px] md:h-full min-h-[350px]">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-90 transition-all hover:scale-105 duration-700"
            />
            {/* Visual Shadow Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

            {/* Float Badge/Banner */}
            {product.overlayText && (
              <div className="absolute top-8 left-8 space-y-1">
                <span className="text-[10px] bg-[#d11149] text-white px-2.5 py-1 font-extrabold uppercase tracking-widest rounded-full">
                  COLLECTION PIECE
                </span>
              </div>
            )}

            {/* Large background brand indicator */}
            <div className="absolute bottom-6 left-6 right-6">
              <h4 className="text-[9px] text-zinc-400 tracking-[0.2em] font-light uppercase">STREETWEAR COLLECTION</h4>
              <p className="text-xl font-bold text-white tracking-widest mt-0.5">{product.name}</p>
            </div>
          </div>

          {/* Right: Fine-detailed Checkout Console */}
          <div className="p-8 md:p-10 flex flex-col justify-between h-full bg-zinc-950">
            <div>
              {/* Product title and premium price tagging */}
              <div className="space-y-1.5 mb-6">
                <span className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{product.category}</span>
                <h2 className="text-2xl md:text-3xl font-black text-white tracking-wider">{product.name}</h2>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-xl font-extrabold text-[#d11149]">{product.price.toFixed(2)} USD</span>
                  <span className="text-xs text-zinc-500 font-medium">Duty tax & shipping included</span>
                </div>
              </div>

              {/* Product description & features */}
              <div className="space-y-4 mb-6 pt-4 border-t border-zinc-900">
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-normal">{product.description}</p>
                <ul className="grid grid-cols-1 gap-1.5 pl-0 text-xs text-zinc-300">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-zinc-500 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive color selective chips */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-3 mb-6">
                  <h4 className="text-xs font-bold text-zinc-400 tracking-wider uppercase">
                    Select Colorway: <span className="text-white ml-1 font-normal">{selectedColor}</span>
                  </h4>
                  <div className="flex gap-2.5">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`group relative w-10 h-10 rounded-full flex items-center justify-center p-0.5 border-2 transition-all ${
                          selectedColor === color.name
                            ? 'border-white scale-110 shadow-lg'
                            : 'border-transparent hover:border-zinc-500'
                        }`}
                        title={color.name}
                      >
                        <span className="w-full h-full rounded-full" style={{ backgroundColor: color.hex }} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Flex row for quantity Selector label */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-900">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Adjustment Count</span>
                <div className="flex items-center border border-zinc-800 bg-zinc-900/60 rounded-xl overflow-hidden p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1.5 text-zinc-400 hover:text-white transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-mono font-bold text-sm text-white select-none">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1.5 text-zinc-400 hover:text-white transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Action Operations */}
            <div className="space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    onAddToBag(product, quantity, selectedColor);
                    onClose();
                  }}
                  className="flex-1 bg-white hover:bg-zinc-200 text-black font-extrabold text-xs md:text-sm tracking-widest py-4 rounded-xl flex items-center justify-center gap-2 uppercase active:scale-[0.98] transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  ADD TO BAG — {(product.price * quantity).toFixed(2)} USD
                </button>
                <button
                  onClick={() => setIsWished(!isWished)}
                  className={`px-4 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center transition-all ${
                    isWished ? 'text-rose-500 border-rose-950/45 scale-105 bg-rose-950/10' : 'text-zinc-500 hover:text-white'
                  }`}
                  title="Add to wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWished ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Guarantees Tag */}
              <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500 font-medium tracking-wide">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>100% Authentic Sudanese Streetwear — Free Repairs</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
