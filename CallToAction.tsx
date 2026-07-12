import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CallToActionProps {
  onShopClick: () => void;
}

export default function CallToAction({ onShopClick }: CallToActionProps) {
  return (
    <section 
      className="relative h-[450px] md:h-[550px] flex items-center justify-center overflow-hidden border-t border-b border-white/5"
      id="cta-alley-banner"
    >
      {/* 1. Underlying Gritty Alleyway Streetwear Photo */}
      <img
        src="/src/assets/images/streetwear_alleyway_models_1781002575353.png"
        alt="Urban alleyway models"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover select-none brightness-50 contrast-105"
      />

      {/* Immersive UI ambient glows */}
      <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] bg-purple-600/5 rounded-full blur-[90px] pointer-events-none" />

      {/* 2. Dark Overlay Gradients for Typography readability */}
      <div className="absolute inset-0 bg-black/75 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/85 pointer-events-none" />

      {/* 3. High-density Typographical statement & central action button */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center space-y-8">
        
        {/* Statement quote from mockup */}
        <div className="space-y-4">
          <motion.h3 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-lg md:text-3xl font-black bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent leading-tight uppercase tracking-wider text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            WAVES ISN'T JUST A HOBBY... <br className="hidden sm:block" /> IT'S A WAY OF LIFE
          </motion.h3>
          <p className="text-[10px] md:text-xs text-blue-400 font-mono tracking-[0.3em] uppercase">
            SUDANESE ACCESSORY CULTURE — CURATED WITH PRECISION
          </p>
        </div>

        {/* Action shop CTA button styled with absolute glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <button
            onClick={onShopClick}
            className="group flex items-center gap-3 bg-white text-black font-extrabold text-xs tracking-widest px-8 py-4 uppercase cursor-pointer hover:bg-zinc-200 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,255,255,0.25)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)]"
          >
            <span>SHOP NOW</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>

      </div>

      {/* Decorative Grid overlays from the theme */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none"></div>

      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
    </section>
  );
}
