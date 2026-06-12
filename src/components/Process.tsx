import { motion } from 'motion/react';
import { Calendar, HelpCircle, Check, Compass } from 'lucide-react';
import { PROCESS_STEPS } from '../data';

export default function Process() {
  return (
    <section id="process" className="bg-studio-black py-24 md:py-32 border-b border-studio-gold/15">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section title */}
        <div className="text-center mb-16 md:mb-24">
          <p className="text-xs uppercase tracking-[0.3em] font-mono text-studio-gold mb-3 font-semibold">
            THE CHRONICLE OF CREATION
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white">
            Our Master Process
          </h2>
          <div className="w-16 h-[1px] bg-studio-gold mt-4 mx-auto" />
          <p className="mt-6 max-w-lg mx-auto text-xs sm:text-sm text-[#A3A3A3] font-serif leading-relaxed">
            From the initial creative visualization to final preservation check-ins, we outline every coordinate of the artistic journey with precision.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative mt-12">
          {/* Subtle connecting line behind elements (Desktop only) */}
          <div className="absolute top-1/2 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-studio-gold/15 to-transparent -translate-y-1/2 hidden lg:block z-0" />

          {/* Staggered step mapping */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 relative z-10">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="bg-[#0e0e0e] border border-studio-gold/10 p-6 md:p-8 flex flex-col justify-between h-[360px] md:h-[380px] hover:border-studio-gold/40 transition-colors duration-500 rounded-sm relative group"
              >
                {/* Active connecting circle element on top center for desktop */}
                <div className="absolute top-[-9px] left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-studio-black border border-studio-gold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden lg:flex">
                  <div className="w-1.5 h-1.5 rounded-full bg-studio-gold animate-ping" />
                </div>

                <div>
                  {/* Step Number & Header */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-studio-gold tracking-widest font-semibold">
                      STEP {step.number}
                    </span>
                    <span className="font-display text-[2.5rem] leading-none text-zinc-800 font-bold opacity-30 select-none group-hover:text-studio-gold/30 transition-colors duration-500">
                      {step.number}
                    </span>
                  </div>

                  {/* Title of Step */}
                  <h3 className="text-lg sm:text-xl font-display uppercase tracking-widest text-studio-white group-hover:text-studio-gold transition-colors duration-300">
                    {step.title}
                  </h3>

                  {/* Description text */}
                  <p className="mt-3 text-xs text-[#A3A3A3] font-serif leading-relaxed line-clamp-3">
                    {step.description}
                  </p>
                </div>

                {/* Bullets Detail parameters */}
                <div className="pt-4 border-t border-studio-gold/5 flex flex-col space-y-2 mt-4">
                  {step.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2">
                      <Check className="w-3 h-3 text-studio-gold mt-0.5 shrink-0" />
                      <span className="text-[10px] text-zinc-400 font-semibold font-mono leading-tight tracking-wide">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>

              </motion.div>
            ))}
          </div>
        </div>

        {/* Minimal Footer reminder of consulting */}
        <div className="mt-16 text-center">
          <p className="font-mono text-[10px] text-zinc-500 tracking-[0.2em] uppercase">
            HAVE QUESTIONS? EACH SESSION STARTS WITH A PRIVATE DISCOVERY STENCIL • <a href="#faq" className="text-studio-gold hover:underline">READ FAQs</a>
          </p>
        </div>

      </div>
    </section>
  );
}
