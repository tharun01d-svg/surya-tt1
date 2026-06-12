import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Instagram, Send, MessageCircle, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenRegistry: () => void;
}

export default function Footer({ onOpenRegistry }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="studio-footer" className="bg-gradient-to-b from-studio-black to-zinc-950 py-16 md:py-24 border-t border-studio-gold/15">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-16">
          
          {/* Col 1: Brand Title (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#" className="flex flex-col tracking-[0.25em] font-display text-2xl font-bold leading-none">
              <span className="text-studio-white">SURYA</span>
              <span className="text-[0.5rem] text-studio-gold tracking-[0.52em] font-mono mt-1 font-medium">
                TATTOO DADDY
              </span>
            </a>
            <p className="text-xs text-zinc-500 font-serif leading-relaxed tracking-wide max-w-sm">
              An award-winning, storytelling custom tattoo hub. Formed on foundations of surgical sterility, personal trust, and world-class craftsmanship under the vision of founder Surya, the "Best Professional Tattoo Artist in Karnataka".
            </p>
            {/* Scroll-to-top custom gold trigger */}
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-3 text-studio-gold hover:text-studio-white transition-colors duration-300 outline-none pb-2"
              title="Return to peak"
            >
              <div className="p-2 border border-studio-gold/20 rounded-full group-hover:border-studio-gold">
                <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform duration-300" />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-bold">
                Return to Peak
              </span>
            </button>
          </div>

          {/* Col 2: Studio Coordinates / Address + Phone + Email (Span 4 now for more room) */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="font-mono text-xs text-studio-gold tracking-widest uppercase font-bold">
              STUDIO COORDINATES
            </h4>
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-studio-gold uppercase tracking-wider block">BENGALURU HEADQUARTERS</span>
                <div className="flex items-start gap-2.5 text-xs text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-studio-gold mt-0.5 shrink-0" />
                  <span className="font-serif leading-relaxed text-[11px]">
                    1890, 1st A Main Rd, Stage I,<br />
                    Kengeri Satellite Town, Bengaluru, KA 560060<br />
                    <span className="text-zinc-600 font-sans text-[10px]">(Near Railway Station Bus Stop)</span>
                  </span>
                </div>
              </div>

              <div className="space-y-1 pt-3 border-t border-zinc-900">
                <span className="text-[9px] font-mono text-studio-gold uppercase tracking-wider block">TUMKUR BRANCH</span>
                <div className="flex items-start gap-2.5 text-xs text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-studio-gold mt-0.5 shrink-0" />
                  <span className="font-serif leading-relaxed text-[11px]">
                    MG Road Tumkur, beside Dwaraka Hotel,<br />
                    Tumkur, KA - 572101<br />
                    <span className="text-zinc-600 font-sans text-[10px]">(Opposite Madhura Bakery)</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Curation Hours (Span 2) */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="font-mono text-xs text-studio-gold tracking-widest uppercase font-bold">
              CURATION HOURS
            </h4>
            <ul className="space-y-3 text-xs text-zinc-400 font-mono text-[11px]">
              <li className="flex justify-between border-b border-zinc-900 pb-1.5">
                <span>MON — SAT</span>
                <span className="text-studio-white">10:00 — 20:00</span>
              </li>
              <li className="flex justify-between border-b border-zinc-900 pb-1.5">
                <span>SUNDAY</span>
                <span className="text-studio-gold tracking-widest font-semibold text-[10px]">BY SESSION ONLY</span>
              </li>
              <li className="text-[10px] text-zinc-500 font-serif leading-relaxed italic pt-1">
                * Prior appointment is highly recommended.
              </li>
            </ul>
          </div>

          {/* Col 4: Digital Channels (Instagram + WhatsApp) (Span 2) */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="font-mono text-xs text-studio-gold tracking-widest uppercase font-bold">
              DIGITAL CANALS
            </h4>
            <div className="flex flex-col space-y-4">
              <a
                href="https://www.instagram.com/suryatattoo_ink?igsh=MXhvaWVwYnRqamc4NQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-xs text-[#A3A3A3] hover:text-studio-gold transition-colors duration-300 font-mono font-medium"
              >
                <Instagram className="w-4 h-4" />
                @SURYA.TATTOO
              </a>
              <a
                href="https://wa.me/918971707788?text=Hello%20Surya%20Tattoo%20Studio!%20I%20would%20love%20to%20discuss%20ideas%20for%20my%20next%20custom%20tattoo.%20Please%20guide%20me%20on%20the%20next%20steps%20for%20a%20design%20consultation%20and%20booking.%20Thank%20you!"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-xs text-[#A3A3A3] hover:text-studio-gold transition-colors duration-300 font-mono font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                WHATSAPP CHAT
              </a>
              <button
                onClick={onOpenRegistry}
                className="inline-flex items-center gap-3 text-xs text-zinc-500 hover:text-studio-gold/80 transition-colors duration-300 font-mono font-bold text-left underline underline-offset-4 pointer-events-auto cursor-pointer"
              >
                STUDIO REGISTRY LOG
              </button>
            </div>
          </div>

        </div>

        {/* Closing details bar */}
        <div className="pt-8 border-t border-studio-gold/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono text-[#525252]">
          <p>© 2026 SURYA TATTOO CO. / TATTOO DADDY • ALL BLUEPRINTS REGISTERED & RESTRICTED.</p>
          <div className="flex space-x-6">
            <span className="hover:text-studio-gold transition-colors duration-300 select-none cursor-pointer">HYGIENE MANIFESTO</span>
            <span>•</span>
            <span className="hover:text-studio-gold transition-colors duration-300 select-none cursor-pointer">TERMS OF PATIENCE</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
