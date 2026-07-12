import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onShopClick: () => void;
}

export default function Hero({ onShopClick }: HeroProps) {
  // Let's generate a quick list of particle coordinates for floating background animations
  const particles = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 8,
    duration: Math.random() * 12 + 10
  }));

  return (
    <div 
      className="relative min-h-screen flex flex-col justify-end items-center bg-[#030303] overflow-hidden pt-16"
      id="hero-section"
    >
      {/* Immersive UI: Ambient Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Immersive UI: Decorative Grid Lines */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none"></div>

      {/* 1. Base Layer: Gritty Street Editorial Background Photo */}
      <img
        src="/src/assets/images/hero_streetwear_models_1781002480908.png"
        alt="Afro Waves Streetwear Model Colection"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-top opacity-75 select-none"
      />

      {/* 2. Visual Layer: Moody Radial Darken, Vignette & Color Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-black/30 to-black/50 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />

      {/* 3. High-Craft Background Animations (Floating ambient particles & neon light dust) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" id="ambient-dust-stage">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute bg-white/20 rounded-full blur-[1px]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`
            }}
            animate={{
              y: [0, -70, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0.1, 0.6, 0.1]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut'
            }}
          />
        ))}

        {/* Ambient indigo and violet glowing blobs under the content */}
        <motion.div 
          className="absolute -top-[10%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-indigo-500/10 blur-[130px]"
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div 
          className="absolute bottom-[15%] right-[20%] w-[35vw] h-[35vw] rounded-full bg-rose-500/5 blur-[140px]"
          animate={{
            scale: [1.1, 0.9, 1.1],
            rotate: [90, 180, 90]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* 4. Morphing SVG wave overlays (Requested premium background animations) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-25">
        <svg className="absolute w-full h-full" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Wave Path 1 */}
          <motion.path
            d="M 0 450 Q 360 300 720 450 T 1440 450"
            stroke="url(#gradient-line-1)"
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={{
              d: [
                "M 0 450 Q 360 300 720 450 T 1440 450",
                "M 0 420 Q 360 480 720 380 T 1440 420",
                "M 0 450 Q 360 300 720 450 T 1440 450"
              ]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Wave Path 2 */}
          <motion.path
            d="M 0 490 Q 360 590 720 420 T 1440 490"
            stroke="url(#gradient-line-2)"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.6"
            animate={{
              d: [
                "M 0 490 Q 360 590 720 420 T 1440 490",
                "M 0 520 Q 360 410 720 510 T 1440 520",
                "M 0 490 Q 360 590 720 420 T 1440 490"
              ]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
          <defs>
            <linearGradient id="gradient-line-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.4)" />
              <stop offset="50%" stopColor="rgba(168, 85, 247, 0.6)" />
              <stop offset="100%" stopColor="rgba(6, 182, 212, 0.4)" />
            </linearGradient>
            <linearGradient id="gradient-line-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(168, 85, 247, 0.3)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0.3)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 5. Big Translucent Typographical Backdrop "WAVES" Block */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none" id="waves-giant-backdrop">
        <h1 
          className="text-[17vw] leading-none font-sans font-black tracking-[0.2em] text-white/20 uppercase select-none active:scale-95 transition-transform duration-1000"
          style={{ letterSpacing: '0.12em', fontFamily: 'var(--font-heading)' }}
        >
          WAVES
        </h1>
      </div>

      {/* 6. Content Row: Centered "SHOP NOW ↗" Button */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center justify-end pb-24 md:pb-32 px-4 gap-4 text-center">
        {/* Immersive UI Active Engine Status Pin */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 mb-4 select-none z-10"
        >
          <span className="flex h-2.5 w-2.5 rounded-full bg-blue-500 animate-pulse"></span>
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest font-mono">v4.0 Core Engine Active</span>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-4 max-w-xl"
        >
          <span className="text-[10px] md:text-xs tracking-[0.3em] font-semibold text-zinc-300 uppercase block font-mono">
            SUDANESE ARCHITECTURE // STREET STYLE
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-white/90 tracking-widest uppercase hidden">
            OWN THE CULTURE
          </h2>
        </motion.div>

        {/* Action Button styled with Immersive UI White Glow Drop Shadow */}
        <motion.button
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          onClick={onShopClick}
          className="group flex items-center gap-4 bg-white text-black font-extrabold text-xs md:text-sm tracking-widest px-8 md:px-10 py-4 uppercase cursor-pointer transition-all duration-300 hover:bg-zinc-200 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.25)] hover:shadow-[0_0_50px_rgba(255,255,255,0.4)]"
          id="hero-shop-button"
        >
          <span>SHOP NOW</span>
          <ArrowUpRight className="w-4 h-4 text-black group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
        </motion.button>
      </div>

      {/* Decorative Slide hint mouse */}
      <div className="absolute bottom-5 flex flex-col items-center gap-1 opacity-50 select-none">
        <span className="text-[10px] font-mono tracking-widest text-zinc-400">SCROLL SYSTEM</span>
        <div className="w-[1.5px] h-6 bg-zinc-800 rounded">
          <motion.div 
            className="w-full h-1/3 bg-white rounded"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </div>
  );
}
