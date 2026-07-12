import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { Search, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProductClick: (product: Product) => void;
}

export default function SearchModal({ isOpen, onClose, onProductClick }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [filtered, setFiltered] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
      setQuery('');
      setFiltered([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setFiltered([]);
    } else {
      const q = query.toLowerCase();
      const results = PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
      setFiltered(results);
    }
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4" id="search-modal-root">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal box */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.23, ease: 'easeOut' }}
            className="w-full max-w-2xl glass-dark rounded-xl overflow-hidden shadow-2xl z-10 border border-zinc-800"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-800/80">
              <Search className="w-5 h-5 text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH FOR DURAGS, BEANIES, MASKS..."
                className="w-full bg-transparent text-white font-medium placeholder-zinc-500 focus:outline-none text-sm md:text-base tracking-wider uppercase"
              />
              <button
                onClick={onClose}
                className="p-1 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results / Suggestions Zone */}
            <div className="max-h-[350px] overflow-y-auto p-5">
              {query.trim() === '' ? (
                <div>
                  <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase mb-3">Popular Searches</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Silk Durag', 'Beanie', 'Face Mask', 'Onyx', 'Heritage Wrap'].map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 hover:bg-zinc-800 hover:border-zinc-700 rounded transition-all tracking-wider uppercase"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : filtered.length > 0 ? (
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-zinc-500 tracking-wider uppercase mb-1">
                    Matching Results ({filtered.length})
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {filtered.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => {
                          onProductClick(product);
                          onClose();
                        }}
                        className="flex items-center gap-4 p-2 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-800/50 hover:border-zinc-700/80 rounded-lg cursor-pointer transition-all"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 object-cover rounded bg-zinc-950 border border-zinc-800 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-white tracking-wider truncate">{product.name}</h4>
                          <p className="text-xs text-zinc-400 capitalize">{product.category}</p>
                        </div>
                        <div className="text-right shrink-0 pr-2">
                          <p className="text-sm font-extrabold text-[#d11149]">{product.price.toFixed(2)} USD</p>
                          <span className="text-[10px] text-zinc-500 uppercase tracking-widest">In Stock</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <ShoppingBag className="w-8 h-8 mx-auto text-zinc-700 mb-2" />
                  <p className="text-sm text-zinc-400 font-medium">No accessories found matching "{query}"</p>
                  <p className="text-xs text-zinc-600 mt-1">Refine your search parameters or check our collections.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
