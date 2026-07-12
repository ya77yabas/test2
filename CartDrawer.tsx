import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, CreditCard, ShieldCheck, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number, color?: string) => void;
  onRemoveItem: (productId: string, color?: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', address: '', zip: '', card: '' });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const shippingThreshold = 75; // FREE shipping above 75 USD
  const shippingCost = subtotal >= shippingThreshold || subtotal === 0 ? 0 : 9.99;
  const total = subtotal + shippingCost;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setIsCheckingOut(false);
      setOrderPlaced(false);
      onClose();
    }, 4000); // Close after 4 seconds of showing order success
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" id="cart-drawer-root">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Slide-out drawer container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md bg-zinc-950 border-l border-zinc-800 shadow-2xl z-10 h-full flex flex-col justify-between"
          >
            {/* Header Block */}
            <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-white" />
                <h2 className="text-base font-black tracking-widest text-white uppercase">YOUR WAVES BAG</h2>
              </div>
              <button
                onClick={onClose}
                className="p-1 px-2 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded text-xs text-zinc-400 hover:text-white transition-colors uppercase tracking-widest font-mono"
              >
                CLOSE
              </button>
            </div>

            {/* Scrollable Contents zone */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {orderPlaced ? (
                /* Interactive Confetti Order Success */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black font-black animate-bounce">
                    ✓
                  </div>
                  <h3 className="text-xl font-black text-white tracking-widest uppercase">ORDER RECEIVED!</h3>
                  <p className="text-xs text-zinc-400 max-w-[280px] leading-relaxed">
                    Wear it with pride. Your Afro Waves collectibles are shipping immediately from our studio hub. Check your email for tracking credentials.
                  </p>
                  <span className="text-[10px] text-zinc-600 font-mono tracking-widest block pt-4">CREATING SHIPMENT...</span>
                </motion.div>
              ) : isCheckingOut ? (
                /* Checkout Form console */
                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div className="pb-2 border-b border-zinc-900 flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Shipping & Billing Details</span>
                    <button
                      type="button"
                      onClick={() => setIsCheckingOut(false)}
                      className="text-xs text-[#d11149] font-bold uppercase tracking-widest"
                    >
                      Back to Bag
                    </button>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-1">Full Name</label>
                      <input
                        required
                        type="text"
                        placeholder="Amna Idris"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-zinc-500 transition-colors uppercase"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-1">Email Address</label>
                      <input
                        required
                        type="email"
                        placeholder="amna@brand.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-zinc-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-1">Delivery Address</label>
                      <input
                        required
                        type="text"
                        placeholder="Nile Street block 5"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-zinc-500 transition-colors uppercase"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-1">Zip / Postal Code</label>
                      <input
                        required
                        type="text"
                        placeholder="11111"
                        value={formData.zip}
                        onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-zinc-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-1">Card Details</label>
                      <input
                        required
                        type="text"
                        placeholder="4111 •••• •••• ••••"
                        maxLength={19}
                        value={formData.card}
                        onChange={(e) => setFormData({ ...formData, card: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-zinc-500 transition-colors font-mono"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 mt-6 bg-white hover:bg-zinc-200 text-black font-extrabold text-xs tracking-widest uppercase rounded-xl flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-4 h-4" />
                    SUBMIT WAVE CO. ORDER
                  </button>
                  <p className="text-[10px] text-center text-zinc-500 font-light mt-2 leading-relaxed">
                    Secure checkout. By purchasing, you consent to our Terms of Sudanese streetwear cultural support.
                  </p>
                </form>
              ) : cart.length > 0 ? (
                /* Itemizer */
                <div className="space-y-4">
                  {/* Shipping Eligibility Indicator */}
                  <div className="bg-zinc-900/60 border border-zinc-900 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-400">
                        {subtotal >= shippingThreshold ? '✓ FREE SHIP ELIGIBILITY REACHED' : 'WAVES FREE SHIP TRACKER'}
                      </span>
                      <span className="font-bold text-white">
                        {subtotal >= shippingThreshold ? '100%' : `${Math.round((subtotal / shippingThreshold) * 100)}%`}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-850 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white transition-all duration-500 ease-out"
                        style={{ width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-zinc-500 font-light">
                      {subtotal >= shippingThreshold
                        ? 'Your shipment matches the $75 threshold. Standard delivery is completely free.'
                        : `Spend another $${(shippingThreshold - subtotal).toFixed(2)} USD more for completely free shipping.`}
                    </p>
                  </div>

                  {/* Product items card list */}
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={`${item.product.id}-${item.selectedColor || ''}`}
                        className="flex gap-4 p-3 bg-zinc-900/10 border border-zinc-900 hover:border-zinc-800 rounded-2xl transition-all"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-16 h-20 object-cover rounded-xl bg-zinc-950 border border-zinc-800 shrink-0"
                        />
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <div className="flex justify-between items-start gap-1">
                              <h4 className="text-xs font-black text-white tracking-wider truncate uppercase">
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() => onRemoveItem(item.product.id, item.selectedColor)}
                                className="text-zinc-600 hover:text-rose-500 p-0.5 transition-colors shrink-0"
                                aria-label="Remove item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            {item.selectedColor && (
                              <p className="text-[10px] text-zinc-500 py-0.5 uppercase tracking-wide">
                                Colour: {item.selectedColor}
                              </p>
                            )}
                          </div>

                          <div className="flex justify-between items-center">
                            {/* Quantity buttons adjusted */}
                            <div className="flex items-center border border-zinc-800 bg-zinc-950 rounded-lg p-0.5 scale-90 origin-left">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1, item.selectedColor)}
                                className="p-1 px-1.5 text-zinc-500 hover:text-white transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-mono font-bold text-white select-none">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1, item.selectedColor)}
                                className="p-1 px-1.5 text-zinc-500 hover:text-white transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            {/* Subtotal unit check */}
                            <span className="text-xs font-extrabold text-white">
                              {(item.product.price * item.quantity).toFixed(2)} USD
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* Empty Cart block */
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16">
                  <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-zinc-600 mb-2">
                    ∅
                  </div>
                  <h3 className="text-xs font-bold tracking-widest text-[#d11149] uppercase">YOUR BAG IS VACANT</h3>
                  <p className="text-xs text-zinc-500 max-w-[220px] leading-relaxed">
                    Build your streetwear configuration. Load our handwoven durags and beanies inside the system.
                  </p>
                  <button
                    onClick={onClose}
                    className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 rounded text-xs text-zinc-300 hover:text-white font-bold uppercase transition-all tracking-wider"
                  >
                    EXPLORE ACCESSORIES
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Total Checkout zones */}
            {!orderPlaced && cart.length > 0 && (
              <div className="p-6 border-t border-zinc-900 space-y-4 bg-zinc-950">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Active Subtotal</span>
                    <span className="font-mono text-white">${subtotal.toFixed(2)} USD</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Shipping Charges</span>
                    <span className="font-mono text-white">
                      {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)} USD`}
                    </span>
                  </div>
                  <div className="w-full border-t border-zinc-900/60 my-2" />
                  <div className="flex justify-between text-sm font-extrabold text-white uppercase tracking-wider">
                    <span>Total Cost</span>
                    <span className="text-[#d11149] font-mono">${total.toFixed(2)} USD</span>
                  </div>
                </div>

                {!isCheckingOut ? (
                  <button
                    onClick={() => setIsCheckingOut(true)}
                    className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-extrabold text-xs tracking-widest uppercase rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                  >
                    PROCEED TO GATEWAY
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : null}

                <div className="flex justify-center items-center gap-2 text-[10px] text-zinc-500 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Payments encrypted with TLS 1.3 standards</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
