import { motion } from 'motion/react';
import { ShieldCheck, Sparkles, HeartHandshake, Compass } from 'lucide-react';
import { IMAGES } from '../data';
import OptimizedImage from './OptimizedImage';

export default function About() {
  const values = [
    {
      icon: <Sparkles className="w-4 h-4 text-studio-gold" />,
      title: 'Our Design Philosophy',
      text: 'Every masterpiece is exclusive. We compose tailored shapes dynamically to align with your naturally occurring muscular structure, treating skin as a sacred dynamic canvas.',
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-studio-gold" />,
      title: 'Sterile Hygiene Lab',
      text: 'Surgical-grade cleanliness is our cardinal baseline. Exceeding hospital code, our workspaces feature advanced triple autoclave spore-testing and single-use cartridge components.',
    },
    {
      icon: <HeartHandshake className="w-4 h-4 text-studio-gold" />,
      title: 'Client-First Hospitality',
      text: 'We restrict guest bookings to guarantee private, isolated sessions. Enjoy custom auditory sensory feeds, pristine comfort loungers, and absolute serenity.',
    },
  ];

  return (
    <section id="about" className="bg-studio-black py-24 md:py-32 border-b border-studio-gold/15 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Portrait photo framing of lead artist (3:4 or editorial layout) */}
          <div className="lg:col-span-5 relative group order-last lg:order-first">
            {/* Elegant framing outline */}
            <div className="absolute -inset-4 border border-studio-gold/20 scale-95 group-hover:scale-100 transition-transform duration-700 pointer-events-none" />
            
            {/* Extra artistic design border details */}
            <div className="absolute bottom-[-10px] right-[-10px] w-12 h-12 border-b-2 border-r-2 border-studio-gold/60" />
            <div className="absolute top-[-10px] left-[-10px] w-12 h-12 border-t-2 border-l-2 border-studio-gold/60" />

            <div className="relative overflow-hidden border border-studio-gold/15 bg-zinc-950 aspect-[3/4]">
              <OptimizedImage
                src={IMAGES.portrait}
                alt="Lead Artist Surya — Tattoo Daddy"
                maxWidth={600}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 grayscale-[5%] contrast-110"
              />
              {/* Matte black soft shadows cover */}
              <div className="absolute inset-0 bg-gradient-to-t from-studio-black via-transparent to-transparent opacity-60" />
            </div>

            {/* Custom caption in Mono */}
            <div className="mt-4 flex justify-between items-center px-1">
              <p className="font-mono text-[10px] text-studio-gold tracking-widest uppercase">
                Surya • Founder & Lead Artist
              </p>
              <p className="font-mono text-[9px] text-zinc-500 tracking-wider">
                "BEST PROFESSIONAL TATTOO ARTIST IN KARNATAKA"
              </p>
            </div>
          </div>

          {/* Right Column: Storytelling editorial content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] font-mono text-studio-gold mb-3 font-semibold justify-center lg:justify-start flex items-center gap-2">
                <Compass className="w-3 h-3 animate-spin duration-1000" />
                THE SURYA LEGACY (ESTD. 2008)
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white leading-tight">
                Where Stories Come Alive<br className="hidden md:inline" /> in Ink
              </h2>
              <div className="w-16 h-[1px] bg-studio-gold mt-4 mx-auto lg:mx-0" />
            </div>

            {/* Introductory copy */}
            <p className="text-base sm:text-lg text-studio-white font-serif tracking-wide leading-relaxed max-w-2xl">
              "A tattoo is more than ink on skin; it is a living dialogue. Each custom artwork we craft narrates your unique story, weaving client aspirations into dynamic masterpieces."
            </p>

            <div className="text-xs sm:text-sm text-[#A3A3A3] font-sans leading-relaxed tracking-wide max-w-2xl space-y-4">
              <p>
                Founded in 2008 by visionary artist Surya (affectionately known as <strong>"Tattoo Daddy"</strong>), Surya Tattoo has become a distinguished sanctuary of custom tattoo artistry in India. Recognized as the <strong>"Best Professional Tattoo Artist in Karnataka"</strong> by Blindwink, Surya leads a highly talented, award-winning team renowned for pushing artistic boundaries and producing breathtaking custom-designed tattoo art.
              </p>
              <p>
                From our main studio nestled dynamically in Stage I, Kengeri Satellite Town, Bengaluru, to our prestigious expanding second branch beside Dwaraka Hotel on MG Road in Tumkur, we deliver world-class tattooing experiences, sterile safety, and highly integrated storytelling.
              </p>
            </div>

            {/* Multi-stage values card grids */}
            <div className="space-y-6 pt-4 text-left">
              {values.map((v, idx) => (
                <div key={idx} className="flex gap-4 items-start border-l border-studio-gold/20 pl-4 hover:border-studio-gold/60 transition-colors duration-300">
                  <div className="p-1.5 border border-studio-gold/10 bg-zinc-950 mt-1 rounded-sm">
                    {v.icon}
                  </div>
                  <div>
                    <h4 className="font-display text-sm tracking-widest uppercase text-studio-white mb-1">
                      {v.title}
                    </h4>
                    <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                      {v.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Signature or seal watermark */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
              <div className="font-display text-lg tracking-wider text-studio-white select-none">
                Surya "Tattoo Daddy"
              </div>
              <span className="w-10 h-[1.5px] bg-[#262626]" />
              <div className="font-mono text-[9px] text-[#525252] tracking-widest">
                SURYA TATTOO OFFICIAL 2026
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
