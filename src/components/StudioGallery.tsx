import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Coffee, Flame } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Lounge' | 'Workstation' | 'Design Studio' | 'Hygiene';
  image: string;
  description: string;
  highlights: string[];
  stats: { label: string; value: string };
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sg1',
    title: 'The Golden Lounge',
    category: 'Lounge',
    image: '/src/assets/images/regenerated_image_1781337785050.png',
    description: 'A luxurious welcoming sanctuary designed to emulate high-end contemporary art galleries. Features private consultation pods and fully air-conditioned comfort.',
    highlights: ['Bespoke leather seating', 'Premium single-origin coffee & tea service', 'Custom curated background ambient acoustics'],
    stats: { label: 'Waiting capacity', value: '12 Guests' }
  },
  {
    id: 'sg4',
    title: 'Creative Design Desk',
    category: 'Design Studio',
    image: '/src/assets/images/regenerated_image_1781337790520.png',
    description: 'Where imagination manifests into physical art. Artists draft custom high-resolution stencils here, mapping designs to perfectly outline natural tissue flow.',
    highlights: ['Ultra HD digital drafting boards', 'Interactive large scale stencil previewers', 'Bespoke custom sketches archives'],
    stats: { label: 'Custom stencils', value: '100% Original' }
  }
];

export default function StudioGallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: ('All' | GalleryItem['category'])[] = ['All', 'Lounge', 'Design Studio'];

  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="studio-gallery" className="bg-studio-black py-24 md:py-32 border-b border-studio-gold/15 relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-studio-gold/[0.02] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-studio-gold/[0.015] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-[1px] bg-studio-gold" />
              <p className="text-xs uppercase tracking-[0.3em] font-mono text-studio-gold font-semibold">
                THE ATELIER EXPERIENCE
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white">
              STUDIO GALLERY
            </h2>
            <div className="w-16 h-[1px] bg-studio-gold mt-4" />
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#A3A3A3] font-serif leading-relaxed">
            Welcome to the sanctuary. Step inside our premium Tumkur atelier—where medical surgical-grade hygiene codes meet an inspiring, luxury museum atmosphere.
          </p>
        </div>

        {/* Categories Navigation Bar */}
        <div className="flex flex-wrap gap-3 sm:gap-4 mb-12 border-b border-zinc-900 pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-[10px] sm:text-xs font-mono tracking-widest uppercase border transition-all duration-300 font-bold ${
                activeCategory === category
                  ? 'border-studio-gold text-studio-gold bg-studio-gold/5'
                  : 'border-zinc-800 text-[#737373] hover:text-studio-white hover:border-zinc-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 2-Column Grid Gallery */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6 }}
                  onClick={() => setLightboxIndex(index)}
                  className="group relative overflow-hidden border border-zinc-900 bg-zinc-950/20 aspect-[4/3] sm:aspect-[16/10] focus-within:ring-1 focus-within:ring-studio-gold select-none cursor-pointer"
                >
                  <div className="absolute inset-0 z-0">
                    <OptimizedImage
                      src={item.image}
                      alt={item.title}
                      maxWidth={800}
                      className="w-full h-full object-cover transition-all duration-700 ease-out scale-100 group-hover:scale-105 group-hover:brightness-[45%] brightness-[80%] filter grayscale-[15%] group-hover:grayscale-0"
                    />
                  </div>

                  {/* Top Category Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="text-[8px] font-bold uppercase tracking-[0.2em] font-mono border border-studio-gold/30 px-2 py-0.5 bg-[#0a0a0a]/90 text-studio-gold">
                      {item.category}
                    </span>
                  </div>

                  {/* Subtle vignette on card */}
                  <div className="absolute inset-0 bg-gradient-to-t from-studio-black via-studio-black/20 to-transparent opacity-85 z-10 transition-opacity duration-500 group-hover:opacity-95" />

                  {/* Info card bottom panel */}
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-20 flex flex-col justify-end translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center justify-between">
                      <h3 className="text-md sm:text-lg font-display uppercase tracking-widest text-[#f5f5f5] group-hover:text-studio-gold transition-colors duration-300">
                        {item.title}
                      </h3>
                      <div className="opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-500">
                        <Eye className="w-4 h-4 text-studio-gold" />
                      </div>
                    </div>
                    <p className="text-[11px] text-zinc-400 font-serif line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mt-1 max-w-lg">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-studio-gold/0 group-hover:border-studio-gold/10 transition-all duration-500 opacity-0 group-hover:opacity-100">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-studio-gold">
                        {item.stats.label}:
                      </span>
                      <span className="text-[10px] font-mono text-zinc-300 font-bold">
                        {item.stats.value}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Overlay Modal */}
        <AnimatePresence>
          {currentItem !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 z-50 bg-studio-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 cursor-zoom-out"
            >
              {/* Close Button top corner */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-2 bg-zinc-900 border border-zinc-800 hover:border-studio-gold text-zinc-400 hover:text-studio-gold transition-all duration-300 z-50 cursor-pointer"
                title="Close gallery viewer"
              >
                <X className="w-5 h-5" />
              </button>

              <div 
                onClick={(e) => e.stopPropagation()} 
                className="relative bg-zinc-950 border border-studio-gold/25 w-full max-w-5xl overflow-hidden flex flex-col md:flex-row shadow-2xl h-[90vh] md:h-auto max-h-[850px] cursor-default"
              >
                {/* Left/Right controls inside modal */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-studio-black/80 border border-zinc-800 text-zinc-400 hover:text-studio-gold hover:border-studio-gold transition-all duration-300 z-30 cursor-pointer"
                  title="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-studio-black/80 border border-zinc-800 text-zinc-400 hover:text-studio-gold hover:border-studio-gold transition-all duration-300 z-30 cursor-pointer"
                  title="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Left Col: High-Res Image view */}
                <div className="w-full md:w-3/5 h-2/5 md:h-auto min-h-[250px] md:min-h-[480px] bg-black relative">
                  <img
                    src={currentItem.image}
                    alt={currentItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle inner shadow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Right Col: High-end space explanation information panel */}
                <div className="w-full md:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-3/5 md:max-h-none border-t md:border-t-0 md:border-l border-zinc-900 bg-[#070707]/90">
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-1.5 text-[9px] font-mono tracking-widest text-studio-gold uppercase font-bold mb-1.5">
                        <Sparkles className="w-3 h-3 text-studio-gold" />
                        <span>{currentItem.category} Segment</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display uppercase tracking-widest text-studio-white border-b border-zinc-900 pb-3">
                        {currentItem.title}
                      </h3>
                    </div>

                    <p className="text-xs text-zinc-400 font-serif leading-relaxed">
                      {currentItem.description}
                    </p>

                    {/* Architectural or Comfort highlights */}
                    <div className="space-y-3.5">
                      <h4 className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-studio-gold/80" />
                        <span>Atelier Standards</span>
                      </h4>
                      <ul className="space-y-2 text-[11px] text-zinc-500 font-sans">
                        {currentItem.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-studio-gold/60 mt-1.5 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-zinc-900/60 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest block">PARAMETER</span>
                      <span className="text-[11px] font-mono text-studio-gold uppercase tracking-wider font-semibold">{currentItem.stats.label}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest block">METRIC</span>
                      <span className="text-[12px] font-mono text-studio-white uppercase tracking-widest font-bold">{currentItem.stats.value}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
