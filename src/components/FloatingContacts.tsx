import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function FloatingContacts() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Elegant entry delay for continuous sensory focus on page loads
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3.5 pointer-events-auto">
          {/* WhatsApp Floating Contact Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
          >
            <a
              href="https://wa.me/918971707788?text=Hello%20Surya%20Tattoo%20Studio!%20I%20would%20love%20to%20discuss%20ideas%20for%20my%20next%20custom%20tattoo.%20Please%20guide%20me%20on%20the%20next%20steps%20for%20a%20design%20consultation%20and%20booking.%20Thank%20you!"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 group relative"
            >
              {/* Ambient Background Green/Gold Fusion Glow Ring */}
              <span className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-studio-gold via-[#25D366]/40 to-[#128C7E]/20 blur-md opacity-75 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 rounded-full" />

              {/* Aesthetic slide-out pill labels containing the WhatsApp contact message */}
              <div className="absolute right-[85%] pr-3 top-1/2 -translate-y-1/2 h-full hidden sm:flex items-center pointer-events-none">
                <div className="bg-[#0b0b0b]/95 border border-studio-gold/25 backdrop-blur-md px-3.5 py-2 rounded-sm shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 bg-[#25D366] rounded-full animate-ping" />
                  <span className="text-[9px] font-mono tracking-[0.2em] text-studio-white uppercase font-bold">
                    CHAT ON WHATSAPP
                  </span>
                </div>
              </div>

              {/* Core Circular Button Container */}
              <div className="relative w-12 h-12 rounded-full bg-[#0a0a0a]/95 border border-studio-gold/30 group-hover:border-[#25D366] flex items-center justify-center text-studio-white shadow-2xl overflow-hidden transition-all duration-300 group-hover:scale-105">
                {/* WhatsApp Brand Accent Background Underlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#128C7E]/40 via-[#25D366]/30 to-transparent group-hover:from-[#128C7E] group-hover:via-[#25D366] group-hover:to-[#128C7E] transition-all duration-500" />
                
                {/* Micro layout diagonal crosshairs to maintain technical precision design */}
                <div className="absolute top-1 left-1 w-1 h-[1px] bg-studio-gold/40" />
                <div className="absolute top-1 left-1 h-1 w-[1px] bg-studio-gold/40" />
                <div className="absolute bottom-1 right-1 w-1 h-[1px] bg-studio-gold/40" />
                <div className="absolute bottom-1 right-1 h-1 w-[1px] bg-studio-gold/40" />

                {/* WhatsApp Official SVG Icon vector with smooth spin hover effect */}
                <svg
                  viewBox="0 0 24 24"
                  className="w-5.5 h-5.5 fill-white group-hover:rotate-12 transition-all duration-300 relative z-10 filter drop-shadow-[0_1px_3px_rgba(0,0,0,0.3)]"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-1.991c1.616.958 3.202 1.45 4.88 1.451 5.437 0 9.86-4.42 9.864-9.864.002-2.637-1.023-5.115-2.887-6.98C16.516 4.75 14.043 3.722 11.4 3.722 6.002 3.722 1.614 8.11 1.611 13.507c.001 1.624.426 3.209 1.233 4.619l-.391 1.425-.333 1.217 1.24-.325 1.506-.394h-.002zm11.758-5.35c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                </svg>
              </div>
            </a>
          </motion.div>

          {/* Instagram Floating Contact Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <a
              href="https://www.instagram.com/suryatattoo_ink?igsh=MXhvaWVwYnRqamc4NQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 group relative"
            >
              {/* Ambient Background Gold/Pink Fusion Glow Ring */}
              <span className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-studio-gold via-[#E1306C]/30 to-[#833AB4]/10 blur-md opacity-75 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 rounded-full" />

              {/* Aesthetic slide-out pill labels containing the profile name */}
              <div className="absolute right-[85%] pr-3 top-1/2 -translate-y-1/2 h-full hidden sm:flex items-center pointer-events-none">
                <div className="bg-[#0b0b0b]/95 border border-studio-gold/25 backdrop-blur-md px-3.5 py-2 rounded-sm shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 flex items-center gap-1.5 whitespace-nowrap">
                  <Sparkles className="w-2.5 h-2.5 text-studio-gold animate-pulse" />
                  <span className="text-[9px] font-mono tracking-[0.2em] text-studio-white uppercase font-bold">
                    @suryatattoo_ink
                  </span>
                </div>
              </div>

              {/* Core Circular Button Container */}
              <div className="relative w-12 h-12 rounded-full bg-[#0a0a0a]/95 border border-studio-gold/30 group-hover:border-studio-gold flex items-center justify-center text-studio-white shadow-2xl overflow-hidden transition-all duration-300 group-hover:scale-105">
                {/* Instagram Brand Accent Background Underlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#F77737]/10 via-[#E1306C]/10 to-[#833AB4]/10 opacity-40 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Micro layout diagonal crosshairs to maintain technical precision design */}
                <div className="absolute top-1 left-1 w-1 h-[1px] bg-studio-gold/40" />
                <div className="absolute top-1 left-1 h-1 w-[1px] bg-studio-gold/40" />
                <div className="absolute bottom-1 right-1 w-1 h-[1px] bg-studio-gold/40" />
                <div className="absolute bottom-1 right-1 h-1 w-[1px] bg-studio-gold/40" />

                {/* Icon component with smooth spin-up hover effect */}
                <Instagram className="w-5 h-5 text-studio-gold group-hover:text-studio-white group-hover:rotate-12 transition-all duration-300 relative z-10" />
              </div>
            </a>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
