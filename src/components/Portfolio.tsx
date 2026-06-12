import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Clock, Ruler, Eye, User } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data';
import { PortfolioItem } from '../types';
import OptimizedImage from './OptimizedImage';

interface PortfolioProps {
  onSelectItem?: (item: PortfolioItem) => void;
}

export default function Portfolio({ onSelectItem }: PortfolioProps) {
  const categories: ('All' | PortfolioItem['category'])[] = [
    'All',
    'Black & Grey',
    'Realism',
    'Fine Line',
    'Traditional',
    'Custom Art',
  ];

  const [activeCategory, setActiveCategory] = useState<'All' | PortfolioItem['category']>('All');

  const filteredItems = activeCategory === 'All'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="bg-studio-black py-24 md:py-32 border-b border-studio-gold/15">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header content with luxury editorial layout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] font-mono text-studio-gold mb-3 font-semibold">
              ARTISAN EXHIBITION
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white">
              Featured Portfolio
            </h2>
            <div className="w-16 h-[1px] bg-studio-gold mt-4" />
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#A3A3A3] font-serif leading-relaxed">
            Exclusively hand-painted compositions engineered to fuse with individual anatomy. Toggle the curated categories below to view custom permanent arts.
          </p>
        </div>

        {/* Categories Tab Selector with Premium Spacing */}
        <div className="overflow-x-auto scrollbar-none -mx-6 px-6 md:mx-0 md:px-0 mb-16 border-b border-studio-gold/10 pb-4">
          <div className="flex space-x-6 sm:space-x-8 md:space-x-12 min-w-max">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className="relative pb-4 text-xs font-mono tracking-[0.25em] uppercase font-bold transition-all duration-300 outline-none"
              >
                <span className={`transition-colors duration-300 ${
                  activeCategory === category ? 'text-studio-gold' : 'text-[#737373] hover:text-studio-white'
                }`}>
                  {category}
                </span>
                
                {/* Active Underline animate */}
                {activeCategory === category && (
                  <motion.div
                    layoutId="portfolioActiveUnderline"
                    className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-studio-gold"
                    transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry or Premium Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.6 }}
                className="relative group bg-studio-black overflow-hidden border border-studio-gold/10 aspect-square flex flex-col justify-end cursor-pointer"
                onClick={() => onSelectItem && onSelectItem(item)}
              >
                {/* Image core layer */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <OptimizedImage
                    src={item.image}
                    alt={item.title}
                    maxWidth={800}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 group-hover:scale-105 filter group-hover:brightness-[40%] brightness-[85%] grayscale-[10%]"
                  />
                </div>

                {/* Ambient vignette background overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-studio-black via-studio-black/40 to-transparent opacity-80 z-10 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Subtitle card content */}
                <div className="relative z-20 p-6 md:p-8 flex flex-col justify-end transform transition-transform duration-500">
                  
                  {/* Category Pill Tag */}
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-studio-gold border border-studio-gold/20 px-2.5 py-1 bg-studio-black/80 rounded-sm">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono group-hover:text-studio-gold/70 transition-colors duration-300">
                      ID: {item.id}
                    </span>
                  </div>

                  {/* Title of Tattoo Artwork */}
                  <h3 className="text-xl sm:text-2xl font-display font-medium text-studio-white uppercase tracking-wider mb-2 group-hover:text-studio-gold transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Divider line that expands on hover */}
                  <div className="w-8 group-hover:w-full h-[1px] bg-studio-gold/30 group-hover:bg-studio-gold/65 transition-all duration-500 mb-4" />

                  {/* Slideable hover parameters specs */}
                  <div className="h-0 group-hover:h-24 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-500 ease-out flex flex-col justify-between pt-1">
                    <div className="grid grid-cols-2 gap-3 text-xs text-[#A3A3A3] font-mono">
                      <div className="flex items-center gap-2">
                        <User className="w-3 h-3 text-studio-gold/70" />
                        <span className="truncate">Canvas: {item.client}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 text-studio-gold/70" />
                        <span>Sess: {item.hours} hrs</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Ruler className="w-3 h-3 text-studio-gold/70" />
                        <span className="truncate">Size: {item.size}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Eye className="w-3 h-3 text-studio-gold/70" />
                        <span className="truncate">By: {item.artist.split(' ')[0]}</span>
                      </div>
                    </div>

                    {/* View Blueprint text link */}
                    <p className="text-[9px] uppercase tracking-[0.2em] text-studio-gold mt-4 font-bold flex items-center gap-1.5 hover:text-studio-white transition-colors duration-300">
                      BOOK APPOINTMENT LIKE THIS DESIGN • 予約
                    </p>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
