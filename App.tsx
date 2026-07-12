import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import BestSellers from './components/BestSellers';
import Categories from './components/Categories';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import PressList from './components/PressList';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import InfoDrawer from './components/InfoDrawer';

import ProductsPage from './components/ProductsPage';
import ProductDetailPage from './components/ProductDetailPage';

import { Product, CartItem } from './types';
import { PRODUCTS } from './data';

export default function App() {
  // Cart state initialized with localStorage support for robust persistence
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('afrowave_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Immersive Navigation Architecture State Router
  const [currentView, setCurrentView] = useState<'home' | 'products' | 'detail'>('home');

  // Modal view states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Sync cart shifts back to client storage
  useEffect(() => {
    localStorage.setItem('afrowave_cart', JSON.stringify(cart));
  }, [cart]);

  // Command scroll navigation helper
  const handleScrollToShop = () => {
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const target = document.getElementById('best-sellers-section');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const target = document.getElementById('best-sellers-section');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('detail');
    window.scrollTo({ top: 0 });
  };

  const handleViewAllClick = () => {
    setCurrentView('products');
    window.scrollTo({ top: 0 });
  };

  const handleLogoClick = () => {
    setCurrentView('home');
    window.scrollTo({ top: 0 });
  };

  // Cart operations
  const handleAddToBag = (product: Product, quantity: number, color: string) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === color
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, quantity, selectedColor: color }];
      }
    });
    setCartOpen(true); // Open the cart immediately so the user gets instant visual confirmation!
  };

  const handleQuickAdd = (product: Product) => {
    const defaultColor = product.colors?.[0]?.name || 'Standard';
    handleAddToBag(product, 1, defaultColor);
  };

  const handleUpdateQuantity = (productId: string, quantity: number, color?: string) => {
    if (quantity <= 0) {
      handleRemoveItem(productId, color);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleRemoveItem = (productId: string, color?: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) => !(item.product.id === productId && item.selectedColor === color)
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Simple keyboard shortcut: Press CMD+K or Ctrl+K to open search overlay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] overflow-x-hidden selection:bg-white selection:text-black" id="app-root-container">
      
      {/* 1. Global Navigation Bar */}
      <Navbar
        cart={cart}
        onCartClick={() => setCartOpen(true)}
        onSearchClick={() => setSearchOpen(true)}
        onProfileClick={() => setProfileOpen(true)}
        onLogoClick={handleLogoClick}
      />

      {currentView === 'home' && (
        <>
          {/* 2. Main Hero Stage */}
          <Hero onShopClick={handleScrollToShop} />

          {/* 3. Infinitely Moving Marquee Ticker */}
          <MarqueeTicker />

          {/* 4. Best Sellers Collection Deck */}
          <BestSellers
            onProductClick={handleProductClick}
            onQuickAdd={handleQuickAdd}
            onViewAllClick={handleViewAllClick}
          />

          {/* 5. Dynamic Categories Interactive Stage */}
          <Categories
            onQuickAdd={handleQuickAdd}
            onProductClick={handleProductClick}
            onViewAllClick={handleViewAllClick}
          />

          {/* 6. Testimonials ("Voices of the Wave") Section */}
          <Testimonials />

          {/* 7. Gritty Breakout Action Banner */}
          <CallToAction onShopClick={handleScrollToShop} />

          {/* 8. Press Brand Mentions */}
          <PressList />
        </>
      )}

      {currentView === 'products' && (
        <ProductsPage
          onProductClick={handleProductClick}
          onQuickAdd={(product, size) => {
            const defaultColor = product.colors?.[0]?.name || 'Standard';
            handleAddToBag(product, 1, defaultColor);
          }}
          onBackToHome={handleLogoClick}
        />
      )}

      {currentView === 'detail' && selectedProduct && (
        <ProductDetailPage
          product={selectedProduct}
          onAddToBag={handleAddToBag}
          onBackToCollection={handleViewAllClick}
          onBackToHome={handleLogoClick}
        />
      )}

      {/* 9. Comprehensive Brand Footer */}
      <Footer />

      {/* -------------------- Interactive Overlays & Drawers -------------------- */}

      {/* Smart Search modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onProductClick={handleProductClick}
      />

      {/* Detailed Product info Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      {/* Slide-out Shopping Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Lineage & Profile Details Drawer */}
      <InfoDrawer
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        userEmail="ceoextravenuue@gmail.com"
      />

    </div>
  );
}
