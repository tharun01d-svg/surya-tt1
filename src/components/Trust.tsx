import { motion } from 'motion/react';
import { Award, Heart, Scroll, ShieldCheck, Sparkles } from 'lucide-react';
import { TRUST_STATS } from '../data';

// Small helper to map unique minimal icons to the trust items
const getIcon = (label: string) => {
  switch (label) {
    case 'Years of Experience':
      return <Award className="w-5 h-5 text-studio-gold" />;
    case 'Happy Clients':
      return <Heart className="w-5 h-5 text-studio-gold" />;
    case 'Custom Designs Created':
      return <Scroll className="w-5 h-5 text-studio-gold" />;
    default:
      return <ShieldCheck className="w-5 h-5 text-studio-gold" />;
  }
};

export default function Trust() {
  return (
    <section id="trust" className="bg-gradient-to-b from-studio-black via-zinc-950/90 to-studio-black py-28 md:py-36 relative overflow-hidden border-b border-zinc-900">
      
      {/* Dynamic Ambient Blur Glows for continuous smoothness */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-studio-gold/[0.02] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-[300px] h-[300px] bg-studio-gold/[0.015] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Pretitle intro */}
        <div className="text-center md:text-left mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex justify-center md:justify-start items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-studio-gold animate-pulse" />
              <p className="text-xs uppercase tracking-[0.35em] font-mono text-studio-gold font-semibold">
                THE MEASURE OF TRUST
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white leading-none">
              UNCOMPROMISING <span className="text-transparent bg-clip-text bg-gradient-to-r from-studio-white via-studio-gold to-studio-white">STANDARDS</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#8E8E8E] font-sans max-w-sm leading-relaxed tracking-wide text-center md:text-left md:mb-1">
            Every millimeter of ink represents a lifetime commitment to clinical excellence, architectural geometry, and clean artistic luxury.
          </p>
        </div>

        {/* Cinematic Grid with Spring Motion & Elegant Micro-Borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {TRUST_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                type: 'spring',
                stiffness: 70,
                damping: 18,
                delay: i * 0.12
              }}
              whileHover={{ 
                y: -6,
                transition: { type: 'spring', stiffness: 120, damping: 15 }
              }}
              className="bg-zinc-950/60 hover:bg-zinc-950 border border-zinc-900/85 hover:border-studio-gold/30 p-8 md:p-9 flex flex-col justify-between h-80 md:h-84 relative overflow-hidden group transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_10px_40px_rgba(0,0,0,0.5)] rounded-sm"
            >
              {/* Fine inner border layout detailing */}
              <div className="absolute top-2 left-2 bottom-2 right-2 border border-studio-gold/[0.02] group-hover:border-studio-gold/[0.06] transition-colors duration-500 pointer-events-none" />
              
              {/* High-end decorative accent line expanding smoothly on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-studio-gold/50 to-transparent w-0 group-hover:w-full mx-auto transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />

              <div>
                {/* Micro premium Icon with Soft Pulse */}
                <div className="mb-8 flex justify-between items-center">
                  <div className="p-2.5 border border-studio-gold/15 bg-zinc-900/40 rounded-sm group-hover:border-studio-gold/40 group-hover:bg-studio-gold/5 transition-all duration-500 ease-out">
                    <div className="group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                      {getIcon(stat.label)}
                    </div>
                  </div>
                  {/* Luxury number signifier */}
                  <div className="flex items-center gap-1.5 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">
                    <Sparkles className="w-2.5 h-2.5 text-studio-gold animate-spin-slow" />
                    <span className="font-mono text-[9px] tracking-widest text-[#737373] group-hover:text-studio-gold font-bold">
                      0{i + 1}
                    </span>
                  </div>
                </div>

                {/* Stat Label */}
                <h3 className="text-xs uppercase tracking-[0.2em] text-studio-white font-mono font-bold group-hover:text-studio-gold transition-colors duration-500">
                  {stat.label}
                </h3>
                
                {/* Description */}
                <p className="mt-4 text-xs text-zinc-400 font-sans leading-relaxed transition-colors duration-500 group-hover:text-zinc-300">
                  {stat.description}
                </p>
              </div>

              {/* Metric Value Block with smooth text-glow style */}
              <div className="mt-6 flex items-baseline justify-between">
                <div>
                  <span className="font-display text-4xl md:text-5xl font-medium tracking-normal text-studio-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-studio-white group-hover:via-studio-gold group-hover:to-studio-white transition-all duration-700 leading-none block">
                    {stat.value}
                  </span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-800 group-hover:bg-studio-gold transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

