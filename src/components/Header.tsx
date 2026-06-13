import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Shield, Award, Compass, Eye, MapPin, Navigation, Phone } from 'lucide-react';

interface HeaderProps {
  onOpenRegistry: () => void;
  registryCount: number;
}

export default function Header({ onOpenRegistry, registryCount }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Locations', href: '#locations' },
    { label: 'The Process', href: '#process' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <header
        id="studio-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-studio-black/95 backdrop-blur-md py-4 border-studio-gold/10'
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand Title */}
          <a
            href="#"
            className="flex flex-col tracking-[0.25em] font-display text-lg md:text-xl font-bold group leading-none"
          >
            <span 
              className="text-studio-white group-hover:text-studio-gold transition-colors duration-300"
              style={{ fontSize: '55px' }}
            >
              SURYA
            </span>
            <span 
              className="text-[0.45rem] text-studio-gold tracking-[0.48em] font-mono mt-1 font-medium"
              style={{ fontSize: '20px' }}
            >
              TATTOOS
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-widest text-[#A3A3A3] hover:text-studio-gold transition-colors duration-300 font-mono font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-4">
            {/* Google Map Symbol Router Link */}
            <a
              href="https://maps.app.goo.gl/yBR1fRxaMukF2unE6"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 text-studio-white hover:text-studio-gold transition-all duration-300 rounded-full border border-zinc-800 hover:border-studio-gold/30 bg-zinc-950/95 hover:bg-zinc-900/60 flex items-center justify-center gap-2 focus:scale-105 group"
              title="Touch to Navigate to Surya Tattoo Tumkur on Google Maps"
            >
              <svg 
                viewBox="0 0 24 24" 
                className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-110" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M19.5 9.5c0-4.14-3.36-7.5-7.5-7.5S4.5 5.36 4.5 9.5c0 3.32 4.14 9.13 6.64 12.06c.45.53 1.27.53 1.72 0c2.5-2.93 6.64-8.74 6.64-12.06Z" fill="#EA4335" />
                <path d="M12 12.25a2.75 2.75 0 1 0 0-5.5a2.75 2.75 0 0 0 0 5.5Z" fill="#FFFFFF" />
                <circle cx="12" cy="9.5" r="1.75" fill="#4285F4" />
              </svg>
              <span className="text-[10px] font-mono tracking-widest font-bold text-zinc-300 group-hover:text-studio-gold transition-colors duration-300">
                84R3+RM
              </span>
            </a>

            {/* Secret Studio Registry View */}
            <button
              onClick={onOpenRegistry}
              className="relative p-2 text-studio-gold/60 hover:text-studio-gold transition-all duration-300 rounded-full border border-studio-gold/10 hover:border-studio-gold/30 bg-studio-black"
              title="Studio Registry Log"
            >
              <Eye className="w-4 h-4" />
              {registryCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-studio-gold text-studio-black font-mono font-bold text-[0.6rem] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {registryCount}
                </span>
              )}
            </button>

            <a
              href="tel:+918971707788"
              className="px-4 py-2.5 bg-transparent border border-studio-gold/40 text-studio-gold text-[10px] uppercase tracking-widest font-mono font-medium hover:bg-studio-gold hover:text-studio-black transition-all duration-500 flex items-center gap-1.5"
              title="Call studio directly"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call: 8971707788</span>
            </a>

            <a
              href="#book"
              className="px-5 py-2.5 bg-transparent border border-studio-gold text-studio-gold text-xs uppercase tracking-widest font-mono font-medium hover:bg-studio-gold hover:text-studio-black transition-all duration-500"
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile Actions Container */}
          <div className="flex items-center space-x-3 lg:hidden">
            {/* Mobile Registry Button */}
            <button
              onClick={onOpenRegistry}
              className="relative p-2 text-studio-gold/80 hover:text-studio-gold rounded-full border border-studio-gold/20 mr-1 bg-studio-black"
            >
              <Eye className="w-4 h-4" />
              {registryCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-studio-gold text-studio-black font-mono font-bold text-[0.6rem] w-4 h-4 rounded-full flex items-center justify-center">
                  {registryCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-studio-white hover:text-studio-gold transition-colors duration-300"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-studio-black pt-24 px-6 flex flex-col justify-between"
          >
            <div className="flex flex-col space-y-6 mt-10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display text-3xl tracking-wider text-studio-white hover:text-studio-gold transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pb-16 flex flex-col space-y-4">
              <a
                href="#book"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-4 bg-studio-gold text-studio-black font-mono font-bold text-sm uppercase tracking-widest hover:bg-studio-white transition-all duration-300"
              >
                Book Consultation
              </a>
              <div className="text-center text-xs text-[#737373] tracking-widest font-mono">
                SURYA TATTOO — ESTD. 2008 / BENGALURU & TUMKUR
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
