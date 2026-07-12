import React from 'react';

export default function MarqueeTicker() {
  const Slogan = () => (
    <div className="flex items-center gap-12 whitespace-nowrap px-4 py-2 text-xs md:text-sm tracking-[0.2em] font-extrabold uppercase slant-1">
      <span>STAY WAVEY</span>
      <span className="text-zinc-500 font-light">—</span>
      <span className="text-white">AFRO WAVES</span>
      <span className="text-zinc-500 font-light">—</span>
      <span className="text-zinc-300">OWN YOUR STYLE</span>
      <span className="text-zinc-500 font-light">—</span>
    </div>
  );

  return (
    <div 
      className="bg-[#030303] border-y border-white/5 overflow-hidden py-2 select-none flex"
      id="marquee-container"
    >
      <div className="flex animate-ticker shrink-0">
        {/* Repeat enough times to guarantee full width seamless overflow loop */}
        <Slogan />
        <Slogan />
        <Slogan />
        <Slogan />
        <Slogan />
        <Slogan />
      </div>
      <div className="flex animate-ticker shrink-0" aria-hidden="true">
        <Slogan />
        <Slogan />
        <Slogan />
        <Slogan />
        <Slogan />
        <Slogan />
      </div>
    </div>
  );
}
