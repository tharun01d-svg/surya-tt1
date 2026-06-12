import { motion } from 'motion/react';
import { Trophy, Sparkles } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

const ACHIEVEMENTS = [
  {
    title: 'Best Professional Tattoo Artist in Karnataka',
    issuer: 'Blindwink India Excellence Awards',
    year: '2023',
    description: 'Awarded to Surya ("Tattoo Daddy") for pioneering elite, high-fidelity custom visual storytelling and maintaining unmatched fine-line detail precision across Karnataka.',
    icon: <Trophy className="w-5 h-5 text-studio-gold" />,
    badge: 'State Honor',
    image: '/src/assets/images/regenerated_image_1781269195566.png'
  },
  {
    title: 'Bespoke Cultural Fusion Master',
    issuer: 'All India Tattoo & Custom Art Convention',
    year: '2023',
    description: 'Acclaimed for seamless artistic fusion of traditional Indian mandala iconography, sacred geometric symmetry, and modern hyper-realistic portraits.',
    icon: <Sparkles className="w-5 h-5 text-studio-gold" />,
    badge: 'National Innovation',
    image: '/src/assets/images/regenerated_image_1781269291156.png'
  }
];

export default function AchievementsIndia() {
  return (
    <section id="achievements" className="bg-gradient-to-b from-studio-black via-zinc-950 to-studio-black py-28 md:py-36 relative overflow-hidden border-b border-zinc-900">
      
      {/* Decorative premium coordinate guides and line details */}
      <div className="absolute top-0 left-12 w-[1px] h-32 bg-gradient-to-b from-studio-gold/25 to-transparent hidden md:block" />
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-studio-gold/10 to-transparent pointer-events-none" />
      <div className="absolute top-10 right-10 flex gap-1 font-mono text-[8px] text-zinc-700 tracking-widest uppercase pointer-events-none select-none">
        <span>IND // RECOGNITIONS</span>
      </div>

      {/* Dynamic ambient color wash glow underneath */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[300px] bg-studio-gold/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Heading Unit */}
        <div className="text-center md:text-left mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex justify-center md:justify-start items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-studio-gold animate-pulse" />
              <p className="text-xs uppercase tracking-[0.35em] font-mono text-studio-gold font-semibold">
                NATIONAL RECOGNITIONS & CERTIFICATIONS
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white leading-tight">
              ARTIST ACHIEVEMENTS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-studio-white via-studio-gold to-zinc-400">
                IN INDIA
              </span>
            </h2>
          </div>
          
          <div className="max-w-md text-center md:text-left">
            <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed tracking-wide">
              Refining the paradigm of continuous artistic innovation in India. From prestigious state honors to elite clinical certifications, Surya leads the country’s high-end bespoke tattoo standard.
            </p>
          </div>
        </div>

        {/* Gorgeous Dual-Column Grid Layout with Real Photo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative">
          
          {ACHIEVEMENTS.map((ach, index) => (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                type: 'spring',
                stiffness: 50,
                damping: 14,
                delay: index * 0.12
              }}
              whileHover={{ y: -6 }}
              className="bg-zinc-950/75 hover:bg-zinc-950 border border-zinc-900/80 hover:border-studio-gold/30 relative rounded-md group overflow-hidden transition-all duration-500 shadow-[0_12px_40px_rgba(0,0,0,0.8)] flex flex-col"
            >
              {/* Photo Display Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-900/90 bg-zinc-900/50">
                <OptimizedImage 
                  src={ach.image} 
                  alt={ach.title}
                  maxWidth={800}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-all duration-700 ease-out brightness-90 group-hover:brightness-100"
                />
                {/* Micro overlay gradient detail */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/10 to-transparent opacity-60" />
                
                {/* Absolute status badges */}
                <span className="absolute top-4 right-4 text-[9px] font-mono font-bold tracking-widest bg-zinc-950/90 text-studio-gold border border-studio-gold/20 px-3 py-1 rounded-full uppercase backdrop-blur-md shadow-lg">
                  {ach.badge}
                </span>

                <div className="absolute bottom-4 left-4 p-2 bg-zinc-950/80 border border-zinc-900 rounded-sm backdrop-blur-md">
                  {ach.icon}
                </div>
              </div>

              {/* Textual & Accolade Content Block */}
              <div className="p-8 flex-1 flex flex-col justify-between space-y-5 relative">
                {/* Thin inner geometric line decoration */}
                <div className="absolute top-2 left-2 bottom-2 right-2 border border-zinc-900/20 group-hover:border-studio-gold/[0.02] transition-colors duration-500 pointer-events-none" />

                {/* Glowing vertical trim animation indicating premium status */}
                <div className="absolute top-0 bottom-0 left-0 w-[2.5px] bg-transparent group-hover:bg-studio-gold/80 transition-all duration-300" />

                <div className="space-y-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-[1px] w-3 bg-studio-gold/60" />
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#737373] group-hover:text-studio-gold transition-colors duration-300">
                      {ach.issuer}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-display uppercase tracking-widest text-studio-white group-hover:text-studio-gold transition-colors duration-500 leading-snug">
                    {ach.title}
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed font-sans group-hover:text-zinc-300 transition-colors duration-500">
                    {ach.description}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-zinc-900/60 group-hover:border-studio-gold/10 transition-colors duration-500">
                  <span className="font-mono text-[9px] text-[#525252] tracking-wider uppercase">
                    OFFICIAL PORTAL REGISTRY ID
                  </span>
                  <span className="font-mono text-[11px] text-studio-gold font-bold tracking-widest">
                    YEAR {ach.year}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
          
        </div>

        {/* Interactive Indian Traditional Touch / Design Watermark Footer */}
        <div className="mt-16 text-center border-t border-zinc-900 pt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-studio-gold animate-pulse" />
            <span className="font-mono text-[9px] tracking-[0.25em] text-[#A3A3A3] uppercase">
              REGISTERED RECOGNITION // OFFICE OF MSME & BLINDWINK
            </span>
          </div>
          <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-sans">
            MEMBER IN STANDING: <strong className="text-studio-gold font-mono font-normal">SURYA TATTOO REGISTRY</strong>
          </div>
        </div>

      </div>
    </section>
  );
}
