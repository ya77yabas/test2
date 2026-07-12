import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ShoppingBag, Heart, ShieldCheck, Truck, RefreshCw, ArrowLeft } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailPageProps {
  product: Product;
  onAddToBag: (product: Product, quantity: number, color: string) => void;
  onBackToCollection: () => void;
  onBackToHome: () => void;
}

export default function ProductDetailPage({ 
  product, 
  onAddToBag, 
  onBackToCollection,
  onBackToHome 
}: ProductDetailPageProps) {
  // Option selection states
  const defaultColor = product.colors?.[0]?.name || 'Standard';
  const [selectedColor, setSelectedColor] = useState<string>(defaultColor);
  const [selectedSize, setSelectedSize] = useState<string>('M'); // default mid-size option
  const [quantity, setQuantity] = useState<number>(1);
  const [isWishlisted, setIsWishlisted] = useState<boolean>(false);

  // Gallery slider simulated state
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  // Simulated alternative angles/views for premium carousel inside Products=details.jpg
  const productAngles = [
    product.image,
    product.image, // repeating for high fidelity simulation
    product.image
  ];

  // Active accordion information tab
  const [activeTab, setActiveTab] = useState<'details' | 'shipping' | 'brand'>('details');

  const activeColorHex = product.colors?.find(c => c.name === selectedColor)?.hex || '#ffffff';

  return (
    <div className="min-h-screen bg-[#030303] text-white pt-24 pb-20 relative overflow-hidden px-4 md:px-8">
      {/* Immersive UI: Ambient Background Glows */}
      <div className="absolute top-[-25%] left-[-15%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-[-15%] right-[-15%] w-[550px] h-[550px] bg-purple-600/5 rounded-full blur-[110px] pointer-events-none"></div>

      {/* Grid Pattern overlays for that digital, premium streetwear apparel feel */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-6">
        
        {/* Breadcrumb row & Back Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-zinc-500 uppercase">
            <button onClick={onBackToHome} className="hover:text-white transition-colors cursor-pointer">HOME</button>
            <span>/</span>
            <button onClick={onBackToCollection} className="hover:text-white transition-colors cursor-pointer">COLLECTION</button>
            <span>/</span>
            <button className="hover:text-white transition-colors cursor-pointer text-zinc-400">{product.category}</button>
            <span>/</span>
            <span className="text-white font-bold truncate max-w-[150px] md:max-w-[300px]">{product.name}</span>
          </div>

          <button
            onClick={onBackToCollection}
            className="group flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            BACK TO COLLECTION
          </button>
        </div>

        {/* Two Column Layout according to Products=details.jpg structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-4">
          
          {/* LEFT COLUMN: Large Centered Image frame with Slider indicator and nav carets */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-[6/5] bg-zinc-950 rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 flex items-center justify-center p-6 group">
              
              {/* Product Photo display with elegant transition */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIdx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.35 }}
                  src={productAngles[activeImageIdx]}
                  alt={`${product.name} angle`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain max-h-[80%] rounded-xl opacity-90 select-none pointer-events-none"
                />
              </AnimatePresence>

              {/* Ambient localized shadow gradient overlays inside image frame */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/60 via-transparent to-transparent pointer-events-none" />

              {/* Navigation Left and Right arrows shown inside the frame layout */}
              <button
                onClick={() => setActiveImageIdx(prev => (prev === 0 ? productAngles.length - 1 : prev - 1))}
                className="absolute left-6 p-2 bg-black/60 hover:bg-black/80 rounded-full border border-white/10 hover:border-white/25 text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                aria-label="Previous image angle"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveImageIdx(prev => (prev === productAngles.length - 1 ? 0 : prev + 1))}
                className="absolute right-6 p-2 bg-black/60 hover:bg-black/80 rounded-full border border-white/10 hover:border-white/25 text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                aria-label="Next image angle"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Carousel Indicator Dots 'o . . .' at the bottom center matching Products=details.jpg */}
              <div className="absolute bottom-6 flex items-center gap-2">
                {productAngles.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      activeImageIdx === idx 
                        ? 'w-6 bg-white shadow-[0_0_10px_rgba(255,255,255,0.7)]' 
                        : 'w-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Micro thumbnail strip under main window */}
            <div className="flex gap-3 justify-center">
              {productAngles.map((ang, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIdx(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border transition-all bg-zinc-950 p-1 flex items-center justify-center ${
                    activeImageIdx === i 
                      ? 'border-white bg-[#0f0f10] scale-102 shadow-md' 
                      : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/25'
                  }`}
                >
                  <img src={ang} alt="angle small preview" referrerPolicy="no-referrer" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Product Detail Info block exactly matching Products=details.jpg parameters */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-3">
              {/* Brand identifier / Tagline caps */}
              <span className="text-[10px] tracking-[0.25em] font-serif text-zinc-500 uppercase block font-mono">
                SUDAN CO. // AFRO WAVES DESIGNER COUTURE
              </span>

              {/* Magnificent Product Header */}
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest text-white uppercase leading-tight">
                {product.name}
              </h1>

              {/* Core bold tagline and price indicator side by side */}
              <div className="flex justify-between items-baseline border-b border-white/5 pb-4">
                <span className="text-xs text-zinc-400 font-mono tracking-widest uppercase italic">{product.tagline}</span>
                <span className="text-2xl font-mono text-white font-black">${product.price.toFixed(2)} USD</span>
              </div>
            </div>

            {/* Description Text block */}
            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-sans">
              {product.description}
            </p>

            {/* Interactive Selectors Section */}
            <div className="space-y-6 pt-2 border-t border-white/5">
              
              {/* 1. COLOR Selection circle pills */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-2.5">
                  <span className="text-[11px] font-mono tracking-widest font-bold text-zinc-400 block uppercase">
                    Select Color: <strong className="text-white">{selectedColor}</strong>
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {product.colors.map((color) => {
                      const isActive = selectedColor === color.name;
                      return (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color.name)}
                          className={`group relative flex items-center justify-center p-0.5 rounded-full border transition-all ${
                            isActive 
                              ? 'border-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.25)]' 
                              : 'border-transparent hover:border-white/20'
                          }`}
                          title={color.name}
                        >
                          <span 
                            className="w-7 h-7 rounded-full block border border-white/15" 
                            style={{ backgroundColor: color.hex }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. SIZE selector box row (from Products=details.jpg structural outline) */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-baseline">
                  <span className="text-[11px] font-mono tracking-widest font-bold text-zinc-400 block uppercase">
                    Select Size: <strong className="text-white">{selectedSize}</strong>
                  </span>
                  <button className="text-[9px] font-mono border-b border-zinc-600 hover:border-white text-zinc-400 hover:text-white uppercase tracking-widest">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((sz) => {
                    const isSelected = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`w-10 h-10 flex items-center justify-center text-[10px] font-bold font-mono rounded-lg border transition-all cursor-pointer ${
                          isSelected 
                            ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.35)] font-black' 
                            : 'bg-transparent text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. QUANTITY Counter Selector block */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono tracking-widest font-bold text-zinc-400 block uppercase">
                  Quantity:
                </span>
                <div className="flex items-center gap-3 w-32 bg-white/5 border border-white/10 rounded-xl p-1 justify-between">
                  <button
                    onClick={() => setQuantity(q => q > 1 ? q - 1 : 1)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
                  >
                    -
                  </button>
                  <span className="text-xs font-mono font-bold text-center w-8">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* Huge action CTA row copying the pill layout and Wishlist block */}
            <div className="flex items-center gap-4 pt-4">
              {/* Massive Pill Action ADD TO BAG */}
              <button
                onClick={() => onAddToBag(product, quantity, selectedColor)}
                className="flex-1 py-4 bg-white hover:bg-zinc-200 text-black font-extrabold text-xs tracking-widest uppercase rounded-full flex items-center justify-center gap-2.5 transition-all cursor-pointer active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.35)]"
              >
                <ShoppingBag className="w-4 h-4 text-black" />
                <span>ADD TO BAG</span>
              </button>

              {/* Wishlist Box Indicator button with Heart outlined/filled */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-4 rounded-full border transition-all cursor-pointer flex items-center justify-center ${
                  isWishlisted 
                    ? 'bg-rose-500/20 border-rose-500 text-rose-400 shadow-[0_0_15px_rgba(239,68,68,0.25)]' 
                    : 'bg-transparent border-white/10 hover:border-white/20 text-zinc-400 hover:text-white'
                }`}
                title="Save product to wishlist"
              >
                <Heart className={`w-4 h-4 transition-transform ${isWishlisted ? 'fill-current scale-110' : ''}`} />
              </button>
            </div>

            {/* Accordion list box mimicking the details dropdown list from page mockup */}
            <div className="border-t border-white/10 pt-4 mt-6 space-y-4">
              
              <div className="flex gap-4 border-b border-white/5 pb-2">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`text-[10px] font-mono tracking-widest uppercase pb-1.5 border-b transition-all ${
                    activeTab === 'details' ? 'border-blue-500 text-white font-bold' : 'border-transparent text-zinc-500 hover:text-zinc-350'
                  }`}
                >
                  Product Details
                </button>
                <button
                  onClick={() => setActiveTab('shipping')}
                  className={`text-[10px] font-mono tracking-widest uppercase pb-1.5 border-b transition-all ${
                    activeTab === 'shipping' ? 'border-blue-500 text-white font-bold' : 'border-transparent text-zinc-500 hover:text-zinc-350'
                  }`}
                >
                  Shipping & Returns
                </button>
                <button
                  onClick={() => setActiveTab('brand')}
                  className={`text-[10px] font-mono tracking-widest uppercase pb-1.5 border-b transition-all ${
                    activeTab === 'brand' ? 'border-blue-500 text-white font-bold' : 'border-transparent text-zinc-500 hover:text-zinc-350'
                  }`}
                >
                  About Designer
                </button>
              </div>

              {/* Accordion Content Block with elegant animated sliding appearance */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs text-zinc-400 leading-relaxed font-sans"
                >
                  {activeTab === 'details' && (
                    <ul className="space-y-2 list-disc list-inside">
                      {product.features?.map((f, i) => (
                        <li key={i} className="text-zinc-350">{f}</li>
                      )) || (
                        <li>Hand-curated fabric configuration designed for premium street styling comfort</li>
                      )}
                      <li>Product authenticity serial code tagged inside fabric layers</li>
                    </ul>
                  )}

                  {activeTab === 'shipping' && (
                    <div className="space-y-2">
                      <p>● Free standard global delivery on orders exceeding $100 USD.</p>
                      <p>● Worldwide express courier tracking with real-time updates dispatched in 1–2 business days.</p>
                      <p>● 14-day hassle-free structural exchanges. Return labels included in select regions.</p>
                    </div>
                  )}

                  {activeTab === 'brand' && (
                    <p>
                      Sudan Co. was founded in Khartoum with a vision to preserve traditional geometric lineages 
                      and African streetwear sensibilities. Every release merges modern high-density tech fabrics 
                      with heritage color fields, forging a premium structural crown dedicated to worldwide culture.
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>

            </div>

            {/* Bottom Disclaimer Banner copying details.jpg info icon message precisely */}
            <div className="pt-4 border-t border-white/5 flex items-center gap-2.5 text-[10px] font-mono text-zinc-500">
              <Truck className="w-4 h-4 text-blue-500" />
              <span>FREE SHIPPING & RETURNS ON ALL ORDERS WORLDWIDE</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
