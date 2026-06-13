import { motion } from 'motion/react';
import { Compass, BookOpen, ArrowRight, Phone } from 'lucide-react';
import { IMAGES } from '../data';
import OptimizedImage from './OptimizedImage';

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-studio-black">
      {/* Cinematic Portrait Asset Background */}
      <div className="absolute inset-0 z-0">
        <OptimizedImage
          src={IMAGES.hero}
          alt="Luxury Tattoo Artist Craft"
          priority={true}
          maxWidth={1920}
          className="w-full h-full object-cover scale-105 filter brightness-50 contrast-115 grayscale-[15%]"
        />
        {/* Soft blackout overlay gradient with deep black to retain color palette constraints */}
        <div className="absolute inset-0 bg-gradient-to-t from-studio-black via-studio-black/60 to-studio-black/50" />
        <div className="absolute inset-0 bg-studio-black/20" />
      </div>

      {/* Editorial Content Frame */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center sm:text-left mt-16">
        <div className="max-w-3xl">
          {/* Subtle upper pre-heading */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 justify-center sm:justify-start mb-6"
          >
            <span className="w-8 h-[1px] bg-studio-gold" />
            <span className="text-[0.7rem] sm:text-xs uppercase tracking-[0.380em] font-mono text-studio-gold font-semibold">
              Exquisite High-End Custom Sanctuary
            </span>
          </motion.div>

          {/* Statement Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-medium text-studio-white uppercase tracking-wider leading-[1.1]"
          >
            More Than Ink.<br className="hidden md:inline" />
            <span className="italic block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-studio-white to-studio-gold">
              A Story On Skin.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 text-sm sm:text-base md:text-lg text-[#D4D4D4] font-serif tracking-wide leading-relaxed max-w-2xl"
          >
            Custom tattoos crafted with surgical precision, uncompromising creativity, and lifetime meaning. Experience the intersection of luxury fashion design and timeless permanent art.
          </motion.p>

          {/* Call-to-actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4"
          >
            <a
              href="#book"
              className="w-full sm:w-auto px-8 py-4 bg-studio-gold text-studio-black uppercase tracking-widest font-mono text-xs font-bold hover:bg-studio-white transition-all duration-500 flex items-center justify-center gap-2 group border border-studio-gold hover:border-studio-white"
            >
              Book Consultation
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>

            <a
              href="#portfolio"
              className="w-full sm:w-auto px-8 py-4 border border-studio-white hover:border-studio-gold text-studio-white hover:text-studio-gold uppercase tracking-widest font-mono text-xs font-bold bg-studio-black/25 backdrop-blur-sm transition-all duration-500 flex items-center justify-center gap-2"
            >
              View Portfolio
            </a>

            <a
              href="tel:+918971707788"
              className="w-full sm:w-auto px-8 py-4 border border-studio-gold/60 hover:bg-studio-gold hover:text-studio-black text-studio-gold uppercase tracking-widest font-mono text-xs font-bold bg-[#eab308]/5 backdrop-blur-sm transition-all duration-500 flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              Call Studio: 8971707788
            </a>
          </motion.div>
        </div>
      </div>

      {/* Luxury aesthetic coordinates / compass in ambient layout margins (Anti-AI-slop rule respected: no generic metrics, just a subtle editorial down indicator) */}
      <div className="absolute bottom-8 left-12 hidden md:block">
        <p className="font-mono text-[9px] text-[#525252] tracking-[0.2em] uppercase">
          EST. MMXXVI • ARTISTRY EXCLUSIVE
        </p>
      </div>

      <div className="absolute bottom-8 right-12 hidden md:block">
        <a
          href="#trust"
          className="font-mono text-[9px] text-studio-gold tracking-[0.2em] uppercase flex items-center gap-2 hover:text-studio-white transition-colors duration-300"
        >
          SCROLL TO EXPLORE
          <span className="w-1.5 h-1.5 rounded-full bg-studio-gold animate-bounce" />
        </a>
      </div>
    </section>
  );
}
