import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? TESTIMONIALS.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === TESTIMONIALS.length - 1 ? 0 : prevIdx + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="bg-studio-black py-24 md:py-32 border-b border-studio-gold/15 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title elements */}
        <div className="text-center mb-16 md:mb-24">
          <p className="text-xs uppercase tracking-[0.3em] font-mono text-studio-gold mb-3 font-semibold">
            THE CHRONICLE OF TRUST
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white">
            Client Testimonials
          </h2>
          <div className="w-16 h-[1px] bg-studio-gold mt-4 mx-auto" />
          <p className="mt-6 max-w-lg mx-auto text-xs sm:text-sm text-[#A3A3A3] font-serif leading-relaxed">
            Read stories from individuals who commissioned their skin blueprints within our quiet sanctuary.
          </p>
        </div>

        {/* Clean Luxury Carousel Slider */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Slide container */}
          <div className="bg-[#0e0e0e] border border-studio-gold/10 p-8 md:p-16 rounded-sm relative z-10 min-h-[420px] flex flex-col justify-between">
            
            {/* Background design accents */}
            <Quote className="absolute top-10 right-10 w-24 h-24 text-zinc-900/40 pointer-events-none stroke-[1]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
              >
                
                {/* Left side: Client profile & micro-circle of what tattoo was done */}
                <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-4">
                  {/* Photo composition */}
                  <div className="relative">
                    {/* Ring aura */}
                    <div className="absolute inset-x-[-4px] inset-y-[-4px] border border-studio-gold/25 rounded-full" />
                    
                    <img
                      src={current.avatar}
                      alt={current.clientName}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-full object-cover border border-studio-gold shadow-md"
                    />
                  </div>

                  <div>
                    <h4 className="font-display text-sm tracking-wider uppercase text-studio-white">
                      {current.clientName}
                    </h4>
                    <p className="font-mono text-[9px] text-studio-gold tracking-widest uppercase mt-0.5 font-bold">
                      {current.tattooCategory}
                    </p>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex gap-1">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-studio-gold text-studio-gold stroke-[1]" />
                    ))}
                  </div>
                </div>

                {/* Center: Quote */}
                <div className="md:col-span-5 space-y-4 text-center md:text-left">
                  <p className="text-base sm:text-lg md:text-xl text-[#F5F5F5] font-serif leading-relaxed italic tracking-wide">
                    "{current.quote}"
                  </p>
                </div>

                {/* Right side: Tattoo Artwork Thumbnail */}
                <div className="md:col-span-3 flex justify-center">
                  <div className="group/test-item relative aspect-square w-32 md:w-full max-w-[160px] overflow-hidden border border-studio-gold/15 hover:border-studio-gold/50 transition-colors duration-500 bg-zinc-950">
                    <img
                      src={current.tattooImage}
                      alt="Finished Design"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter brightness-90 saturate-[90%] transition-transform duration-500 group-hover/test-item:scale-105"
                    />
                    {/* Overlay text on hover */}
                    <div className="absolute inset-0 bg-studio-black/80 flex flex-col items-center justify-center opacity-0 group-hover/test-item:opacity-100 transition-opacity duration-300 pointer-events-none p-2">
                      <p className="font-mono text-[8px] text-studio-gold tracking-widest text-center font-bold">
                        REVIEWED BLUEPRINT
                      </p>
                      <p className="text-[10px] text-white font-serif mt-1 font-semibold">
                        View Artwork
                      </p>
                    </div>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Custom elegant indicators and toggle arrows */}
            <div className="flex items-center justify-between mt-12 pt-6 border-t border-studio-gold/10">
              {/* Pagination Dots Indicators */}
              <div className="flex space-x-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 outline-none ${
                      currentIndex === i ? 'w-6 bg-studio-gold' : 'w-1.5 bg-zinc-700 hover:bg-zinc-500'
                    }`}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <div className="flex space-x-4">
                <button
                  onClick={prev}
                  className="p-3 border border-studio-gold/15 text-studio-gold hover:text-studio-black hover:bg-studio-gold hover:border-studio-gold transition-all duration-300 rounded-sm"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={next}
                  className="p-3 border border-studio-gold/15 text-studio-gold hover:text-studio-black hover:bg-studio-gold hover:border-studio-gold transition-all duration-300 rounded-sm"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
