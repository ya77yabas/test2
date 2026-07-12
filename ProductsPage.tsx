import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Grid, List, ChevronDown, ShoppingCart, Eye, ArrowLeft, SlidersHorizontal } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface ProductsPageProps {
  onProductClick: (product: Product) => void;
  onQuickAdd: (product: Product, size?: string) => void;
  onBackToHome: () => void;
}

export default function ProductsPage({ onProductClick, onQuickAdd, onBackToHome }: ProductsPageProps) {
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSeason, setSelectedSeason] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('default');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');

  // Interactive drop-down states for filters in the header bar
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Layout view style: grid versus list
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Track selected sizes for quick interaction on each product card
  const [cardSelectedSizes, setCardSelectedSizes] = useState<Record<string, string>>({});

  // Unique lists for filtering
  const categoriesList = ['all', 'durags', 'beanies', 'masks'];
  const seasonsList = ['all', 'SS/26 Essence', 'FW/26 Heritage'];
  const colorsList = ['all', 'Onyx Black', 'Burgundy Rose', 'Royal Violet', 'Stealth Black', 'Digital White', 'Slate Gray'];
  const sizesList = ['all', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

  // Handle dropdown toggle
  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  // Filtered and sorted products
  const processedProducts = useMemo(() => {
    let list = [...PRODUCTS];

    // 1. Category Filter
    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    // 2. Season Filter (simulated for high fidelity)
    if (selectedSeason !== 'all') {
      if (selectedSeason.includes('SS/26')) {
        list = list.filter((p) => p.id.includes('silk') || p.id.includes('mask'));
      } else {
        list = list.filter((p) => p.id.includes('beanie') || p.id.includes('heritage'));
      }
    }

    // 3. Color Filter
    if (selectedColor !== 'all') {
      list = list.filter((p) => p.colors?.some((c) => c.name === selectedColor));
    }

    // 4. Sort
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'alphabetical') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [selectedCategory, selectedSeason, sortBy, selectedColor]);

  // Handle setting size for a specific product card
  const handleSelectCardSize = (productId: string, size: string) => {
    setCardSelectedSizes((prev) => ({
      ...prev,
      [productId]: size,
    }));
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white pt-24 pb-20 relative overflow-hidden px-4 md:px-8">
      {/* Immersive UI: Ambient Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Decorative Grid Lines */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        
        {/* Navigation Breadcrumb & Page title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <button 
              onClick={onBackToHome}
              className="group inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white uppercase tracking-widest transition-colors mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              BACK TO HOME
            </button>
            <h1 className="text-3xl md:text-5xl font-black tracking-widest uppercase bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent" style={{ fontFamily: 'var(--font-heading)' }}>
              THE COLLECTION
            </h1>
          </div>

          {/* Quick status details */}
          <div className="flex items-center gap-4 text-xs font-mono text-zinc-500">
            <span>SHOWING {processedProducts.length} OF {PRODUCTS.length} ITEMS</span>
            <div className="h-4 w-[1px] bg-white/10" />
            <span>SS/26 EDITION Active</span>
          </div>
        </div>

        {/* --- Image Products-a.jpg-inspired Top Filter Ribbon Bar --- */}
        <div className="bg-[#0b0b0d]/80 border border-white/5 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-xl z-20 relative">
          
          {/* Filter Dropdowns on the Left */}
          <div className="flex flex-wrap items-center gap-2 md:gap-4">
            
            <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500 flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3 text-blue-500" />
              FILTERS:
            </span>

            {/* Category Filter */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('category')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold tracking-wider uppercase border border-white/5 hover:border-white/10 transition-all text-zinc-350"
              >
                <span>Category: <strong className="text-white">{selectedCategory}</strong></span>
                <ChevronDown className={`w-3.5 h-3.5 text-zinc-550 transition-transform ${activeDropdown === 'category' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'category' && (
                <div className="absolute left-0 mt-2 w-48 bg-[#0b0b0d] border border-white/10 rounded-xl shadow-2xl p-2 z-30 space-y-1">
                  {categoriesList.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setActiveDropdown(null);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase transition-colors ${
                        selectedCategory === cat 
                          ? 'bg-blue-600 text-white font-bold' 
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Season Filter */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('season')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold tracking-wider uppercase border border-white/5 hover:border-white/10 transition-all text-zinc-350"
              >
                <span>Season: <strong className="text-white">{selectedSeason === 'all' ? 'All' : selectedSeason}</strong></span>
                <ChevronDown className={`w-3.5 h-3.5 text-zinc-550 transition-transform ${activeDropdown === 'season' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'season' && (
                <div className="absolute left-0 mt-2 w-48 bg-[#0b0b0d] border border-white/10 rounded-xl shadow-2xl p-2 z-30 space-y-1">
                  {seasonsList.map((sea) => (
                    <button
                      key={sea}
                      onClick={() => {
                        setSelectedSeason(sea);
                        setActiveDropdown(null);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase transition-colors ${
                        selectedSeason === sea 
                          ? 'bg-blue-600 text-white font-bold' 
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {sea}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Colour Filter */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('color')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold tracking-wider uppercase border border-white/5 hover:border-white/10 transition-all text-zinc-350"
              >
                <span>Colour: <strong className="text-white">{selectedColor === 'all' ? 'All' : selectedColor}</strong></span>
                <ChevronDown className={`w-3.5 h-3.5 text-zinc-550 transition-transform ${activeDropdown === 'color' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'color' && (
                <div className="absolute left-0 mt-2 w-52 bg-[#0b0b0d] border border-white/10 rounded-xl shadow-2xl p-2 z-30 space-y-1">
                  {colorsList.map((col) => (
                    <button
                      key={col}
                      onClick={() => {
                        setSelectedColor(col);
                        setActiveDropdown(null);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase transition-colors ${
                        selectedColor === col 
                          ? 'bg-blue-600 text-white font-bold' 
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {col === 'all' ? 'All Colors' : col}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sort by Filter */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('sort')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold tracking-wider uppercase border border-white/5 hover:border-white/10 transition-all text-zinc-350"
              >
                <span>Sort by: <strong className="text-white">{
                  sortBy === 'default' ? 'Default' :
                  sortBy === 'price-asc' ? 'Price: Low' :
                  sortBy === 'price-desc' ? 'Price: High' :
                  'Alphabetical'
                }</strong></span>
                <ChevronDown className={`w-3.5 h-3.5 text-zinc-550 transition-transform ${activeDropdown === 'sort' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'sort' && (
                <div className="absolute left-0 mt-2 w-48 bg-[#0b0b0d] border border-white/10 rounded-xl shadow-2xl p-2 z-30 space-y-1">
                  <button
                    onClick={() => { setSortBy('default'); setActiveDropdown(null); }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase ${sortBy === 'default' ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
                  >
                    Default
                  </button>
                  <button
                    onClick={() => { setSortBy('price-asc'); setActiveDropdown(null); }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase ${sortBy === 'price-asc' ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
                  >
                    Price: Low to High
                  </button>
                  <button
                    onClick={() => { setSortBy('price-desc'); setActiveDropdown(null); }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase ${sortBy === 'price-desc' ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
                  >
                    Price: High to Low
                  </button>
                  <button
                    onClick={() => { setSortBy('alphabetical'); setActiveDropdown(null); }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs tracking-wider uppercase ${sortBy === 'alphabetical' ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
                  >
                    Alphabetical
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Reset Filters & Display controls on the Right */}
          <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 border-white/5 pt-2 md:pt-0">
            {/* Clear filters button */}
            {(selectedCategory !== 'all' || selectedSeason !== 'all' || selectedColor !== 'all' || sortBy !== 'default') && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedSeason('all');
                  setSelectedColor('all');
                  setSortBy('default');
                }}
                className="text-[10px] font-mono hover:text-blue-400 text-zinc-500 uppercase tracking-widest cursor-pointer transition-colors"
              >
                [ RESET FILTERS ]
              </button>
            )}

            {/* Layout switch icons from Products-a.jpg */}
            <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-white'}`}
                aria-label="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-white'}`}
                aria-label="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* --- Product Grid displaying EXACT structural patterns of Products-a.jpg --- */}
        {processedProducts.length === 0 ? (
          <div className="relative border border-white/5 rounded-3xl bg-white/5 p-20 text-center space-y-4">
            <p className="text-lg font-mono text-zinc-400">NO DESIGNS MATCHED YOUR SELECTIONS</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSeason('all');
                setSelectedColor('all');
                setSortBy('default');
              }}
              className="px-6 py-2.5 bg-white text-black font-extrabold text-[10px] tracking-widest uppercase rounded-lg hover:bg-zinc-200 transition-colors"
            >
              SHOW ALL COLLECTION
            </button>
          </div>
        ) : (
          <div className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12'
              : 'space-y-6 max-w-4xl mx-auto'
          }>
            {processedProducts.map((product) => {
              const activeCardSize = cardSelectedSizes[product.id] || 'M';
              
              if (viewMode === 'grid') {
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    key={product.id}
                    className="group flex flex-col space-y-4 cursor-pointer"
                    onClick={() => onProductClick(product)}
                  >
                    {/* Tall elegant container with a slightly higher aspect ratio just like the photos */}
                    <div 
                      className="relative aspect-[3/4] bg-zinc-950 rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center p-4 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] z-10"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />

                      {product.overlayText && (
                        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-20 group-hover:opacity-30 transition-opacity">
                          <p className={product.overlayText.style}>{product.overlayText.text}</p>
                        </div>
                      )}

                      {/* Quick-action deep layer visible via slide/hover */}
                      <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5 space-y-2 z-20">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickAdd(product, activeCardSize);
                          }}
                          className="w-full py-3 bg-white hover:bg-zinc-200 text-black font-extrabold text-[10px] tracking-widest uppercase rounded-lg flex items-center justify-center gap-1.5 transition-all text-center shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          ADD BAG ({activeCardSize})
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onProductClick(product);
                          }}
                          className="w-full py-3 bg-white/5 hover:bg-white/10 text-white font-extrabold text-[10px] tracking-widest uppercase border border-white/10 rounded-lg flex items-center justify-center gap-1.5 z-20 transition-all"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          DEEP DETAILS
                        </button>
                      </div>
                    </div>

                    {/* Left-Aligned Name & Pricing Details underneath the image - exactly copying 'Products-a.jpg' */}
                    <div className="space-y-3 z-10">
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold tracking-widest text-white uppercase group-hover:text-blue-400 transition-colors truncate max-w-[70%]">
                          {product.name}
                        </h3>
                        <span className="text-xs font-mono font-medium text-zinc-400">
                          ${product.price.toFixed(2)} USD
                        </span>
                      </div>

                      {/* Horizontal Size Selection Row beneath the titles - exactly matching Products-a.jpg structure */}
                      <div 
                        className="flex items-center gap-1.5"
                        onClick={(e) => e.stopPropagation()} // Prevent micro size buttons from opening page detail view
                      >
                        {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((sz) => {
                          const isSelected = activeCardSize === sz;
                          return (
                            <button
                              key={sz}
                              onClick={() => handleSelectCardSize(product.id, sz)}
                              className={`w-7 h-7 flex items-center justify-center text-[9px] font-bold font-mono rounded-md border transition-all ${
                                isSelected 
                                  ? 'bg-white text-black border-white shadow-[0_0_10px_rgba(255,255,255,0.4)]' 
                                  : 'bg-transparent text-zinc-500 border-white/10 hover:border-white/30 hover:text-white'
                              }`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                );
              } else {
                // List item layout style
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={product.id}
                    onClick={() => onProductClick(product)}
                    className="group bg-white/5 hover:bg-white/10 p-4 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-6 cursor-pointer"
                  >
                    <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 relative border border-white/10 bg-zinc-950">
                      <img src={product.image} alt={product.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="text-[9px] font-mono font-bold text-blue-400 uppercase tracking-widest">{product.category}</span>
                      <h3 className="text-sm font-bold tracking-widest text-white uppercase group-hover:text-blue-400 transition-colors">{product.name}</h3>
                      <p className="text-xs text-zinc-400 truncate max-w-xl">{product.description}</p>
                    </div>
                    <div className="text-right space-y-3 shrink-0">
                      <span className="text-sm font-mono text-white block font-black">${product.price.toFixed(2)} USD</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAdd(product, activeCardSize);
                        }}
                        className="py-1.5 px-3 bg-white hover:bg-zinc-200 text-black font-extrabold text-[9px] tracking-widest uppercase rounded-lg transition-all"
                      >
                        QUICK ADD
                      </button>
                    </div>
                  </motion.div>
                );
              }
            })}
          </div>
        )}

      </div>
    </div>
  );
}
