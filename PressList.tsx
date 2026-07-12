import React from 'react';

export default function PressList() {
  const brands = [
    'VOGUE',
    'HYPEBEAST',
    'HIGHSNOBIETY',
    'COMPLEX',
    'SUDANESE ART COLLECTIVE'
  ];

  return (
    <div 
      className="bg-[#030303] border-y border-white/5 py-10 overflow-hidden select-none flex items-center justify-center"
      id="press-section"
    >
      <div className="max-w-7xl mx-auto px-4 w-full">
        {/* Continuous wrapping ticker for brand publications */}
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:gap-x-16 text-center">
          {brands.map((brand, i) => (
            <span
              key={i}
              className="text-xs md:text-sm font-black italic tracking-[0.25em] text-zinc-500 hover:text-white transition-all duration-300 uppercase cursor-default"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
