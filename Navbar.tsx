import React from 'react';
import Logo from './Logo';
import { Menu, Search, User, ShoppingBag, Bell, Github } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onCartClick: () => void;
  onSearchClick: () => void;
  onProfileClick: () => void;
  onLogoClick?: () => void;
}

export default function Navbar({ cart, onCartClick, onSearchClick, onProfileClick, onLogoClick }: NavbarProps) {
  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-40 bg-[#030303]/50 backdrop-blur-xl border-b border-white/5 px-4 md:px-8 py-2 md:py-3 transition-all duration-300"
      id="main-nav"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Section: Menu Drawer trigger & Custom Brand Logo */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onProfileClick}
            className="p-1 px-2 border border-white/10 hover:border-white/20 rounded-lg text-zinc-400 hover:text-white transition-all cursor-pointer bg-white/5"
            aria-label="Toggle Navigation Options"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div 
            onClick={() => onLogoClick ? onLogoClick() : window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-24 md:w-28 text-white cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all"
          >
            <Logo />
          </div>
        </div>

        {/* Middle Section: Integrated Search Input block mimicking Mockup */}
        <div className="flex-1 max-w-md hidden sm:block">
          <button
            onClick={onSearchClick}
            className="w-full flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full px-5 py-2.5 text-xs text-zinc-400 font-mono tracking-widest text-left transition-all relative group"
          >
            <Search className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors" />
            <span className="truncate">SEARCH COLLECTION...</span>
            <div className="absolute right-4 text-[10px] text-zinc-500 border border-white/5 bg-[#030303]/80 px-1.5 rounded font-sans uppercase">
              ⌘K
            </div>
          </button>
        </div>

        {/* Right Section: Small Search toggle (mobile), Profile avatar, Shopping Bag Drawer toggle */}
        <div className="flex items-center gap-3">
          {/* Mobile search toggle */}
          <button
            onClick={onSearchClick}
            className="sm:hidden p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors border border-transparent hover:border-white/5"
            aria-label="Open Search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* User profile toggle */}
          <button
            onClick={onProfileClick}
            className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors relative border border-transparent hover:border-white/5"
            aria-label="User profile"
          >
            <User className="w-[18px] h-[18px]" />
          </button>

          {/* Elegant Shopping Bag with Notification Badge */}
          <button
            onClick={onCartClick}
            className="p-2 px-2.5 bg-white/5 hover:bg-white/10 hover:scale-105 border border-white/10 rounded-xl text-zinc-300 hover:text-white transition-all relative flex items-center gap-1.5"
            aria-label="Cart Bag"
          >
            <ShoppingBag className="w-[17px] h-[17px]" />
            <span className="text-xs font-mono font-bold">{cartCount}</span>
            {cartCount > 0 && (
              <span className="absolute top-1 right-2 flex h-2 w-2 justify-end translate-x-1 -translate-y-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
