import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-studio-black py-24 md:py-32 border-b border-studio-gold/15">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        {/* Title Section */}
        <div className="text-center mb-16 md:mb-24">
          <p className="text-xs uppercase tracking-[0.3em] font-mono text-studio-gold mb-3 font-semibold">
            THE ACQUISITION OF KNOWLEDGE
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-[1px] bg-studio-gold mt-4 mx-auto" />
          <p className="mt-6 max-w-lg mx-auto text-xs sm:text-sm text-[#A3A3A3] font-serif leading-relaxed">
            Pristine clarity leads to ultimate relaxation. Review our detailed structural guidelines on skin preparation, discomfort, and custom design policies.
          </p>
        </div>

        {/* Premium Accordion Layout */}
        <div className="space-y-6">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border border-studio-gold/10 rounded-sm bg-[#0e0e0e] transition-all duration-300 ${
                  isOpen ? 'border-studio-gold/30' : 'hover:border-studio-gold/20'
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left outline-none cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#525252] group-hover:text-studio-gold transition-colors duration-300">
                      0{idx + 1}
                    </span>
                    <h3 className="text-sm sm:text-base md:text-lg font-display uppercase tracking-widest text-studio-white group-hover:text-studio-gold transition-colors duration-300">
                      {faq.question}
                    </h3>
                  </div>

                  {/* Indicator Sign */}
                  <span className="p-1 border border-studio-gold/10 rounded-sm group-hover:border-studio-gold/30 bg-studio-black transition-colors duration-300 text-studio-gold">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                {/* Animated Accordion Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 md:px-8 pb-8 pt-2 border-t border-studio-gold/5 space-y-4">
                        <p className="text-xs sm:text-sm text-[#B3B3B3] font-serif leading-relaxed">
                          {faq.answer}
                        </p>
                        {faq.details && (
                          <div className="bg-studio-black/80 border border-studio-gold/5 p-4 rounded-sm">
                            <span className="text-[9px] uppercase font-mono text-studio-gold tracking-widest font-semibold block mb-1">
                              • EXCLUSIVE TECHNICAL PROTOCOL
                            </span>
                            <p className="text-[11px] text-zinc-400 font-sans leading-relaxed tracking-wide">
                              {faq.details}
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Footnote instruction */}
        <div className="mt-16 text-center">
          <p className="font-mono text-[10px] text-[#525252] tracking-[0.2em] uppercase">
            HAVE AN UNANSWERED SPECS ENQUIRY? <a href="#book" className="text-studio-gold hover:underline">SUBMIT A PRIVATE CONSULTATION CALL</a>
          </p>
        </div>

      </div>
    </section>
  );
}
