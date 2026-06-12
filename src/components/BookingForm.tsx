import { useState, FormEvent, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Check, ShieldCheck, Mail, Calendar, Coins, User, Phone, Edit, ArrowRight, Printer, Sparkles, ExternalLink } from 'lucide-react';
import { BookingRequest, PortfolioItem } from '../types';

interface BookingFormProps {
  onNewBooking: (booking: BookingRequest) => void;
  selectedDesign?: PortfolioItem | null;
}

export default function BookingForm({ onNewBooking, selectedDesign }: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [idea, setIdea] = useState('');
  const [placement, setPlacement] = useState('');
  const budget = 'Consultation Required';
  const [preferredDate, setPreferredDate] = useState('');

  // Auto-fill logic when a design is selected
  useEffect(() => {
    if (selectedDesign) {
      setIdea(`I would love to book a private session for a custom design inspired by the masterpiece: "${selectedDesign.title}" (Style: ${selectedDesign.category}, Reference ID: ${selectedDesign.id}).`);
      
      const sizeLower = selectedDesign.size.toLowerCase();
      if (sizeLower.includes('sleeve')) {
        setPlacement('Full Sleeve');
      } else if (sizeLower.includes('forearm') || sizeLower.includes('wrist') || sizeLower.includes('arm')) {
        setPlacement('Forearm / Arm');
      } else if (sizeLower.includes('chest') || sizeLower.includes('rib')) {
        setPlacement('Chest / Ribs');
      } else if (sizeLower.includes('shoulder') || sizeLower.includes('back')) {
        setPlacement('Shoulder / Back');
      } else if (sizeLower.includes('thigh') || sizeLower.includes('calf') || sizeLower.includes('leg')) {
        setPlacement('Thigh / Calf');
      } else {
        setPlacement('Custom Placement');
      }
    }
  }, [selectedDesign]);

  // State to manage successful receipt letters
  const [createdBooking, setCreatedBooking] = useState<BookingRequest | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const placementOptions = [
    'Forearm / Arm',
    'Full Sleeve',
    'Chest / Ribs',
    'Shoulder / Back',
    'Thigh / Calf',
    'Custom Placement',
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !placement || !preferredDate) return;

    setIsSubmitting(true);

    // Simulate luxury loading state
    setTimeout(() => {
      const newBooking: BookingRequest = {
        id: `AUR-${Math.floor(100000 + Math.random() * 900000)}`,
        name,
        phone,
        email,
        idea: idea || "Custom session requested.",
        placement,
        budget,
        preferredDate,
        createdAt: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        status: 'Pending Review',
      };

      // Persist locally
      const existing = localStorage.getItem('aureum_bookings');
      const bookingsList = existing ? JSON.parse(existing) : [];
      bookingsList.unshift(newBooking);
      localStorage.setItem('aureum_bookings', JSON.stringify(bookingsList));

      // Callback to update navbar/count indicators
      onNewBooking(newBooking);

      setCreatedBooking(newBooking);
      setIsSubmitting(false);

      // Clean inputs
      setName('');
      setPhone('');
      setEmail('');
      setIdea('');
      setPlacement('');
      setPreferredDate('');
    }, 1500);
  };

  return (
    <section id="book" className="bg-studio-black py-24 md:py-32 border-b border-studio-gold/15 relative">
      {/* Background aesthetic details */}
      <div className="absolute right-0 bottom-0 opacity-[0.02] text-studio-gold pointer-events-none transform translate-y-10 translate-x-10">
        <span className="font-display font-black text-[18rem] uppercase select-none leading-none">
          INK
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Left Column: Hospitality text/booking parameters (Span 5) */}
          <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] font-mono text-studio-gold mb-3 font-semibold">
                COMMISSION AN ORIGINAL
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white leading-tight">
                Reserve Your Private Session
              </h2>
              <div className="w-16 h-[1px] bg-studio-gold mt-4 mx-auto lg:mx-0" />
            </div>

            <p className="text-sm sm:text-base text-[#A3A3A3] font-serif leading-relaxed">
              We operate exclusively by appointment to maintain absolute sanctuary privacy and aseptic safety standards. Fill out your specifications below to initiate your curation.
            </p>

            <div className="space-y-6 pt-4 text-left">
              <div className="flex gap-4 items-start">
                <Check className="w-4 h-4 text-studio-gold mt-1" />
                <p className="text-xs text-[#A3A3A3] leading-relaxed font-sans">
                  <strong className="text-studio-white font-mono uppercase tracking-wider text-[10px]">Zero Stencil Copies</strong>: Your design draft will be composed entirely from primary references and destroyed once tattoo work starts.
                </p>
              </div>
              <div className="flex gap-4 items-start">
                <Check className="w-4 h-4 text-studio-gold mt-1" />
                <p className="text-xs text-[#A3A3A3] leading-relaxed font-sans">
                  <strong className="text-studio-white font-mono uppercase tracking-wider text-[10px]">Isolated Workstation</strong>: No foot-traffic noise, guest clutter, or visual exposure during tattooing. Pristine studio silence or soft curated music list.
                </p>
              </div>
              <div className="flex gap-4 items-start">
                <Check className="w-4 h-4 text-studio-gold mt-1" />
                <p className="text-xs text-[#A3A3A3] leading-relaxed font-sans">
                  <strong className="text-studio-white font-mono uppercase tracking-wider text-[10px]">Lifetime Restoration</strong>: All custom artworks commissioned at Surya Tattoo carry a complimentary lifelong check-up and restoration touch-up warranty.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-studio-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-500">
              <p>RESPONSE LATENCY: &lt; 24 HOURS</p>
              <p className="text-studio-gold font-bold">★ VERIFIED REVIEWS 4.98/5</p>
            </div>
          </div>

          {/* Right Column: Premium Booking Form inputs (Span 7) */}
          <div className="lg:col-span-7">
            <div className="bg-[#0e0e0e] border border-studio-gold/10 p-8 md:p-12 rounded-sm relative">
              
              <div className="mb-8 pb-4 border-b border-studio-gold/10 flex items-center justify-between">
                <span className="font-mono text-xs text-studio-gold tracking-widest font-bold">
                  AUREUM REGISTRY COMMISSION FORM
                </span>
                <span className="text-[10px] text-zinc-500 font-mono">
                  VER: 2026.1
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Connected Portfolio Item display */}
                <AnimatePresence>
                  {selectedDesign && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      className="mb-6 p-4 border border-studio-gold/30 bg-studio-gold/[0.04] flex items-center justify-between gap-4 rounded-sm overflow-hidden"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 border border-studio-gold/20 overflow-hidden rounded-sm flex-shrink-0 bg-zinc-950">
                          <img 
                            src={selectedDesign.image} 
                            alt={selectedDesign.title} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover" 
                          />
                        </div>
                        <div className="text-left">
                          <p className="text-[9px] uppercase tracking-[0.2em] font-mono text-studio-gold">CONNECTED ARTWORK • 予約</p>
                          <h4 className="text-xs uppercase font-bold text-studio-white tracking-widest">{selectedDesign.title}</h4>
                        </div>
                      </div>
                      <span className="text-[9px] font-mono border border-studio-gold/20 px-2.5 py-1 text-zinc-300 bg-zinc-950 uppercase rounded-sm flex-shrink-0">
                        {selectedDesign.category}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Field Row 1: Name and Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-[#737373] font-mono font-bold">
                      Your Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#525252]" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Johnathan Sterling"
                        className="w-full bg-studio-black border border-studio-gold/10 focus:border-studio-gold px-12 py-3.5 text-xs text-studio-white placeholder-zinc-700 outline-none transition-all duration-300 rounded-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-[#737373] font-mono font-bold">
                      Contact Phone *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#525252]" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 019-2831"
                        className="w-full bg-studio-black border border-studio-gold/10 focus:border-studio-gold px-12 py-3.5 text-xs text-studio-white placeholder-zinc-700 outline-none transition-all duration-300 rounded-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Field Row 2: Email and Preferred Date */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-[#737373] font-mono font-bold">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#525252]" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sterling@luxury.com"
                        className="w-full bg-studio-black border border-studio-gold/10 focus:border-studio-gold px-12 py-3.5 text-xs text-studio-white placeholder-zinc-700 outline-none transition-all duration-300 rounded-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-[#737373] font-mono font-bold">
                      Preferred Booking Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#525252]" />
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full bg-studio-black border border-studio-gold/10 focus:border-studio-gold px-12 py-3.5 text-xs text-studio-white outline-none transition-all duration-300 rounded-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Field Row 3: Placement Selection */}
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase tracking-widest text-[#737373] font-mono font-bold">
                    Target Body Placement *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {placementOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPlacement(opt)}
                        className={`py-3 px-3 border text-[10px] uppercase font-mono tracking-wider transition-all duration-300 outline-none ${
                          placement === opt
                            ? 'border-studio-gold text-studio-gold bg-studio-gold/5'
                            : 'border-studio-gold/10 text-zinc-400 hover:border-studio-gold/40'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>


                {/* Submission CTA Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4.5 bg-studio-gold text-studio-black uppercase tracking-[0.25em] font-mono text-xs font-bold hover:bg-studio-white transition-all duration-500 rounded-sm flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-studio-black border-t-transparent rounded-full animate-spin" />
                        Transmitting Registry Specs...
                      </>
                    ) : (
                      <>
                        Reserve Your Session
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Luxury Cinematic Booking Success Receipt Modal Overlay */}
      <AnimatePresence>
        {createdBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-studio-black/95 flex items-center justify-center p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="bg-[#0e0e0e] border border-studio-gold max-w-2xl w-full p-8 md:p-12 relative overflow-hidden text-center justify-between"
            >
              
              {/* Elegant framing design details */}
              <div className="absolute top-0 left-0 w-2 h-20 bg-studio-gold" />
              <div className="absolute top-0 left-0 w-20 h-2 bg-studio-gold" />
              <div className="absolute bottom-0 right-0 w-2 h-20 bg-studio-gold" />
              <div className="absolute bottom-0 right-0 w-20 h-2 bg-studio-gold" />

              {/* Watermark detail */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] text-studio-gold pointer-events-none text-9xl font-display font-bold select-none whitespace-nowrap">
                AUREUM PASS
              </div>

              <div className="space-y-8">
                {/* Success Icon */}
                <div className="inline-flex p-4 bg-studio-gold/10 border border-studio-gold rounded-full text-studio-gold">
                  <ShieldCheck className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[9px] text-[#A3A3A3] tracking-[0.4em] uppercase font-bold">
                    AUREUM PRIVATE SANCTUARY SEALS
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display uppercase tracking-widest text-studio-white">
                    Commission Request Received
                  </h3>
                  <div className="w-12 h-[1px] bg-studio-gold mt-4 mx-auto" />
                </div>

                {/* Ticket Details Body */}
                <div className="border border-studio-gold/10 p-6 bg-studio-black rounded-sm max-w-lg mx-auto text-left space-y-4">
                  <div className="flex justify-between border-b border-zinc-900 pb-2 text-[10px] font-mono tracking-wider">
                    <span className="text-zinc-500 uppercase">Registry Ticket ID</span>
                    <span className="text-studio-gold font-bold">{createdBooking.id}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2 text-[10px] font-mono tracking-wider">
                    <span className="text-zinc-500 uppercase">Canvas Name</span>
                    <span className="text-studio-white">{createdBooking.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2 text-[10px] font-mono tracking-wider">
                    <span className="text-zinc-500 uppercase">Placement Targets</span>
                    <span className="text-studio-white">{createdBooking.placement}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2 text-[10px] font-mono tracking-wider">
                    <span className="text-zinc-500 uppercase">Preferred Date</span>
                    <span className="text-studio-white">{createdBooking.preferredDate}</span>
                  </div>
                  <div className="text-[10px] font-mono tracking-wider text-zinc-500 flex flex-col pt-2 leading-relaxed">
                    <span className="uppercase text-[9px] text-zinc-600 block mb-1">CONCEPT VISUALIZATION DRAFTED:</span>
                    <p className="text-zinc-400 font-sans italic">"{createdBooking.idea}"</p>
                  </div>
                </div>

                {/* Post-Booking Google Maps Navigation Integration */}
                <div className="border border-studio-gold/20 p-5 bg-zinc-950/80 rounded-sm max-w-lg mx-auto text-left space-y-3 relative group">
                  <div className="absolute top-2.5 right-3 flex items-center gap-1.5 font-mono text-[8px] text-studio-gold font-bold">
                    <span className="w-1.5 h-1.5 bg-studio-gold rounded-full animate-ping" />
                    LIVE ROUTE ACTIVE
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-studio-gold" />
                    <span className="font-mono text-[9px] text-studio-gold uppercase tracking-[0.2em] font-bold">Recommended Studio Navigation</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                    You have successfully submitted your commission! Save the physical location of the award-winning <strong className="text-studio-white uppercase">Surya Tattoo Tumkur Studio</strong> (Plus Code: 84R3+RM) to your Google Maps directly below.
                  </p>
                  <a
                    href="https://maps.app.goo.gl/yBR1fRxaMukF2unE6"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2.5 w-full py-2.5 bg-studio-gold/10 hover:bg-studio-gold text-studio-gold hover:text-studio-black border border-studio-gold/30 font-mono text-[9px] tracking-widest uppercase font-bold flex items-center justify-center gap-2 transition-all duration-300 rounded-sm"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Launch Google Maps Navigation (84R3+RM)
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <p className="text-xs text-zinc-500 font-serif leading-relaxed max-w-md mx-auto">
                  A personal curator from our administrative board is preparing your timeline parameters. We will contact you at <span className="text-studio-white font-mono font-bold text-[11px]">{createdBooking.email}</span> within 24 hours to secure your live interview.
                </p>

                {/* Actions bottom */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                  <button
                    onClick={() => window.print()}
                    className="px-6 py-2.5 border border-studio-gold/30 text-studio-gold text-[10px] font-mono uppercase tracking-[0.2em] hover:bg-studio-gold hover:text-studio-black transition-all duration-300 rounded-sm flex items-center gap-2 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print Invitation Pass
                  </button>
                  <button
                    onClick={() => setCreatedBooking(null)}
                    className="px-8 py-2.5 bg-studio-gold text-studio-black text-[10px] font-mono uppercase tracking-[0.2em] font-bold hover:bg-studio-white hover:text-studio-black transition-all duration-300 rounded-sm cursor-pointer"
                  >
                    Acknowledge & Close
                  </button>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
