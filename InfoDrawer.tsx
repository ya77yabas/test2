import React from 'react';
import { X, MapPin, Hand, Mail, ShieldCheck, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InfoDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail: string;
}

export default function InfoDrawer({ isOpen, onClose, userEmail }: InfoDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-start" id="info-drawer-root">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Left panel slide drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-sm bg-zinc-950 border-r border-zinc-900 shadow-2xl z-50 h-full flex flex-col justify-between p-6"
          >
            <div className="space-y-8">
              {/* Top dismissal row */}
              <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
                <span className="text-xs font-black tracking-widest text-[#d11149] uppercase font-mono">
                  OUR LINNAGE
                </span>
                <button
                  onClick={onClose}
                  className="p-1 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors"
                  aria-label="Close Info Drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cultural Brand intro */}
              <div className="space-y-4">
                <h3 className="text-lg font-extrabold text-white tracking-wider uppercase">AFRO WAVES BRAND</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  We are a premium streetwear fashion collective crafting traditional African hair protection accessories designed for modern urban environments. Our items pay sincere homage to historic Sudanese weave grids, constructed to provide high-quality compression styling.
                </p>
              </div>

              {/* Highlight values */}
              <div className="space-y-3 pt-4 border-t border-zinc-900">
                <h4 className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase font-mono">PROJECT MANIFEST</h4>
                
                <div className="flex gap-3 items-start">
                  <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">Rooted in Sudan</h5>
                    <p className="text-[11px] text-zinc-500 leading-normal">
                      Sourced meticulously alongside local weavers in Khartoum hubs supporting sustainable traditional techniques.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start pt-2">
                  <Hand className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">Anatomical Fit</h5>
                    <p className="text-[11px] text-zinc-500 leading-normal">
                      Every durag utilizes heavy-density flatlock sewing to maximize pressure, preserve wave layouts, and avoid scalp lines.
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive user session metadata */}
              <div className="pt-4 border-t border-zinc-900 space-y-3">
                <h4 className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase font-mono">User Environment</h4>
                <div className="bg-zinc-900/40 border border-zinc-900 p-3 rounded-xl space-y-1">
                  <p className="text-[10px] text-zinc-400">Authenticated account:</p>
                  <p className="text-[11px] font-mono text-zinc-200 truncate">{userEmail || 'guest@afrowave.co'}</p>
                </div>
              </div>
            </div>

            {/* Bottom contact row */}
            <div className="space-y-4 border-t border-zinc-900 pt-6">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <Mail className="w-4 h-4 text-[#5828c4]" />
                <span>support@afrowave.co</span>
              </div>
              <p className="text-[9px] text-zinc-650 font-mono tracking-wider uppercase leading-snug">
                Designed with precision. Afro Waves Co. is a registered cultural trademark.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
