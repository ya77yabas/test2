import React, { useState } from 'react';
import Logo from './Logo';
import { Instagram, Twitter, Globe, Send, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3500);
    }
  };

  return (
    <footer 
      className="bg-[#030303] text-white border-t border-white/5 pt-20 pb-12 px-6 md:px-12 font-sans relative"
      id="app-footer"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 pb-16 border-b border-white/5">
        
        {/* Left Core Branding block */}
        <div className="md:col-span-4 space-y-6">
          <div className="w-28 md:w-32 text-white">
            <Logo />
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed tracking-wider">
            DEFINING THE NEXT WAVE OF SUDANESE STREETWEAR. ROOTED IN TRADITION, BUT BUILT FOR THE FUTURE.
          </p>

          {/* Social Icons matching mockup */}
          <div className="flex gap-4.5 pt-2">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 bg-white/5 border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white rounded-xl transition-all hover:scale-105"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 bg-white/5 border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white rounded-xl transition-all hover:scale-105"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a 
              href="https://google.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 bg-white/5 border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white rounded-xl transition-all hover:scale-105"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Middle Columns: SHOP directory links */}
        <div className="md:col-span-2.5 space-y-4">
          <h4 className="text-xs font-black tracking-widest text-zinc-400 uppercase font-mono">SHOP</h4>
          <ul className="space-y-2.5 text-xs text-zinc-500 pl-0">
            {['ALL PRODUCTS', 'NEW ARRIVALS', 'BEANIE COLLECTION', 'DURAG SERIES', 'FACE MASKS'].map((link) => (
              <li key={link}>
                <a href="#best-sellers-section" className="hover:text-white transition-colors tracking-wider uppercase font-medium">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Middle Columns: SUPPORT directory links */}
        <div className="md:col-span-2.5 space-y-4">
          <h4 className="text-xs font-black tracking-widest text-zinc-400 uppercase font-mono">SUPPORT</h4>
          <ul className="space-y-2.5 text-xs text-zinc-500 pl-0">
            {['SHIPPING & RETURNS', 'TRACK ORDER', 'SIZE GUIDE', 'CONTACT US', 'PRIVACY POLICY'].map((link) => (
              <li key={link}>
                <a href="#best-sellers-section" className="hover:text-white transition-colors tracking-wider uppercase font-medium">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Newsletter Signup support */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-black tracking-widest text-blue-400 uppercase font-mono">NEWSLETTER</h4>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Gain early access to exclusive collection releases, cultural drops, and wave care tips.
          </p>
          <form onSubmit={handleSubscribe} className="relative flex items-center mt-2">
            <input
              type="email"
              placeholder="YOUR EMAIL"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 focus:border-white/25 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none uppercase font-mono transition-colors"
              required
            />
            <button
              type="submit"
              className="absolute right-2.5 p-1.5 bg-white hover:bg-zinc-200 text-black rounded-lg transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              aria-label="Subscribe"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
          {subscribed && (
            <div className="flex items-center gap-1.5 text-blue-400 text-[10px] font-bold tracking-widest uppercase">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              <span>TRANSMISSION SUCCESSFUL</span>
            </div>
          )}
        </div>

      </div>

      {/* Extreme Bottom row for legal compliance and design credit */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono tracking-widest text-zinc-650">
        <span>© 2026 AFRO WAVES. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-4">
          <a href="#best-sellers-section" className="hover:text-white transition-colors">PRIVACY TERMS</a>
          <span>•</span>
          <a href="#best-sellers-section" className="hover:text-white transition-colors">TERMS OF USE</a>
        </div>
      </div>
    </footer>
  );
}
