import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Compass, ExternalLink, Copy, Check, Clock, Phone, Navigation } from 'lucide-react';

interface StudioLocation {
  id: string;
  name: string;
  tagline: string;
  plusCode: string;
  address: string;
  landmark: string;
  phone: string;
  hours: string;
  googleMapsUrl: string;
  embedUrl: string;
}

export default function StudioMap() {
  const [activeTab, setActiveTab] = useState<'bengaluru' | 'tumkur'>('tumkur');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const locations: Record<'bengaluru' | 'tumkur', StudioLocation> = {
    tumkur: {
      id: 'tumkur',
      name: 'Tumkur Studio',
      tagline: 'PREMIER REGIONAL ATELIER',
      plusCode: '84R3+RM Tumakur, Karnataka',
      address: 'MG Road Tumkur, beside Dwaraka Hotel, Tumkur, Karnataka - 572101',
      landmark: 'Opposite Madhura Bakery',
      phone: '+91 99000 00000',
      hours: '10:00 AM — 8:00 PM (Sunday by Session)',
      googleMapsUrl: 'https://maps.app.goo.gl/yBR1fRxaMukF2unE6',
      embedUrl: 'https://maps.google.com/maps?q=84R3%2BRM%20Tumakur%20Karnataka&t=&z=16&ie=UTF8&iwloc=&output=embed'
    },
    bengaluru: {
      id: 'bengaluru',
      name: 'Bengaluru Headquarters',
      tagline: 'FLAGSHIP STORIES STUDIO',
      plusCode: 'XHWG+G4 Bengaluru, Karnataka',
      address: '1890, 1st A Main Rd, Stage I, Kengeri Satellite Town, Bengaluru, Karnataka - 560060',
      landmark: 'Near Railway Station Bus Stop',
      phone: '+91 99000 00000',
      hours: '10:00 AM — 8:00 PM (Sundays by appointment)',
      googleMapsUrl: 'https://maps.google.com/?q=1890,+1st+A+Main+Rd,+Stage+I,+Kengeri+Satellite+Town,+Bengaluru,+KA+560060',
      embedUrl: 'https://maps.google.com/maps?q=1890,%201st%20A%20Main%20Rd,%20Stage%20I,%20Kengeri%20Satellite%20Town,%20Bengaluru,%20Karnataka%20560060&t=&z=16&ie=UTF8&iwloc=&output=embed'
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const current = locations[activeTab];

  return (
    <section id="locations" className="py-24 bg-studio-black relative overflow-hidden border-t border-zinc-900">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[450px] h-[450px] bg-studio-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-studio-gold/3 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Headings */}
        <div className="text-center md:text-left mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex justify-center md:justify-start items-center gap-2 mb-3">
              <span className="h-[1px] w-8 bg-studio-gold" />
              <p className="text-xs uppercase tracking-[0.3em] font-mono text-studio-gold font-semibold">
                SOCIETY ATLAS
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white leading-tight">
              STUDIO <span className="text-transparent bg-clip-text bg-gradient-to-r from-studio-white via-studio-gold to-studio-white">GEOLOCATIONS</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#A3A3A3] font-sans max-w-md leading-relaxed tracking-wide text-center md:text-left md:mb-1">
            Whether at our flagship hub or our premium Tumkur atelier, experience surgical sterility and world-class tattooing. Select a branch below for live map coordinates.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
          <button
            onClick={() => setActiveTab('tumkur')}
            className={`px-6 py-3 font-mono text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-2 border cursor-pointer ${
              activeTab === 'tumkur'
                ? 'border-studio-gold bg-studio-gold/10 text-studio-white shadow-[0_0_15px_rgba(201,168,76,0.15)] font-bold'
                : 'border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-studio-white hover:border-zinc-700'
            }`}
          >
            <Compass className={`w-3.5 h-3.5 ${activeTab === 'tumkur' ? 'text-studio-gold rotate-45' : 'text-zinc-500'} transition-transform duration-500`} />
            Tumkur Atelier (84R3+RM)
          </button>
          
          <button
            onClick={() => setActiveTab('bengaluru')}
            className={`px-6 py-3 font-mono text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-2 border cursor-pointer ${
              activeTab === 'bengaluru'
                ? 'border-studio-gold bg-studio-gold/10 text-studio-white shadow-[0_0_15px_rgba(201,168,76,0.15)] font-bold'
                : 'border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-studio-white hover:border-zinc-700'
            }`}
          >
            <MapPin className={`w-3.5 h-3.5 ${activeTab === 'bengaluru' ? 'text-studio-gold' : 'text-zinc-500'}`} />
            Bengaluru Headquarters
          </button>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Coordinates details Card (Take 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-zinc-900 bg-zinc-950/70 p-8 relative overflow-hidden group">
            {/* Fine border details */}
            <div className="absolute top-2 left-2 bottom-2 right-2 border border-studio-gold/5 pointer-events-none" />
            <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-studio-gold/20" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-studio-gold/20" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-studio-gold/20" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-studio-gold/20" />

            <div className="space-y-8 relative z-10">
              <div>
                <span className="font-mono text-[9px] text-[#737373] tracking-[0.2em] block uppercase mb-1">
                  {current.tagline}
                </span>
                <h3 className="text-2xl font-display text-studio-white uppercase tracking-wider">
                  {current.name}
                </h3>
                <div className="w-12 h-[1px] bg-studio-gold/40 mt-3" />
              </div>

              {/* Core Attributes */}
              <div className="space-y-5">
                
                {/* Plus Code Highlight (Highly requested) */}
                <div className="space-y-1.5 p-3 bg-zinc-900/40 border border-zinc-800/60 rounded-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-studio-gold uppercase tracking-wider block font-bold">
                      PLUS CODE LOCATION
                    </span>
                    <button
                      onClick={() => handleCopyCode(current.plusCode)}
                      className="text-[9px] font-mono text-zinc-500 hover:text-studio-gold transition-colors flex items-center gap-1 cursor-pointer"
                      title="Copy Plus Code to clipboard"
                    >
                      {copiedCode === current.plusCode ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-500">COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>COPY CODE</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="font-mono text-xs text-studio-white tracking-wide break-all font-semibold select-all">
                    {current.plusCode}
                  </p>
                </div>

                {/* Street Address */}
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-[#525252] uppercase tracking-wider block">
                    PHYSICAL COORDINATES
                  </span>
                  <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                    {current.address}
                  </p>
                </div>

                {/* Landmark info */}
                <div className="space-y-1 pt-1">
                  <span className="text-[9px] font-mono text-[#525252] uppercase tracking-wider block">
                    NEIGHBORHOOD LANDMARK
                  </span>
                  <p className="text-xs text-studio-gold italic font-serif">
                    {current.landmark}
                  </p>
                </div>

                {/* Direct Contact */}
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-zinc-900/60">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-[#525252] uppercase tracking-wider block">
                      TELEPHONE LINE
                    </span>
                    <a href={`tel:${current.phone}`} className="text-xs font-mono text-zinc-300 hover:text-studio-gold transition-colors flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-studio-gold" />
                      {current.phone}
                    </a>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-[#525252] uppercase tracking-wider block">
                      CONSULTING HOURS
                    </span>
                    <div className="text-[10px] font-mono text-zinc-300 flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-studio-gold" />
                      10 AM — 8 PM
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Action Buttons Footer */}
            <div className="pt-8 relative z-10 mt-8">
              <a
                href={current.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 bg-studio-gold text-studio-black font-mono text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-studio-white transition-all duration-300 shadow-[0_4px_20px_rgba(201,168,76,0.15)] group"
              >
                <Navigation className="w-3.5 h-3.5 fill-studio-black group-hover:rotate-12 transition-transform duration-300" />
                Launch Google Maps App
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </div>

          {/* Map Viewer Panel (Take 7 cols) */}
          <div className="lg:col-span-7 border border-zinc-900 bg-zinc-950 p-2 relative group overflow-hidden h-[450px] lg:h-auto">
            {/* Ambient gold glow highlight on container */}
            <div className="absolute inset-0 border border-studio-gold/10 group-hover:border-studio-gold/30 transition-all duration-500 pointer-events-none" />
            
            <div className="w-full h-full relative overflow-hidden bg-zinc-900/50 group/map-inner">
              {/* Dynamic Map Loader Frame */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full absolute inset-0"
                >
                  <iframe
                    src={current.embedUrl}
                    className="w-full h-full border-0 grayscale invert contrast-[1.1] opacity-60 group-hover/map-inner:opacity-85 transition-all duration-700"
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    title={`Surya Tattoo Daddy - Map location for ${current.name}`}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Glassmorphic Tap Interception Layer (Touch/click anywhere on map goes instantly to directions) */}
              <a
                href={current.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute inset-0 z-20 bg-studio-black/10 hover:bg-studio-black/20 focus:bg-studio-black/25 flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-colors duration-300 group/overlay-btn"
              >
                <div className="px-5 py-3 bg-[#0d0d0d]/95 border border-studio-gold/30 group-hover/overlay-btn:border-studio-gold text-studio-white flex items-center gap-2.5 backdrop-blur-md shadow-2xl transition-all duration-300 scale-95 group-hover/overlay-btn:scale-100 max-w-xs sm:max-w-md">
                  <Compass className="w-4 h-4 text-studio-gold animate-spin-slow" />
                  <div className="text-left">
                    <span className="font-mono text-[9px] block uppercase tracking-[0.2em] text-studio-gold font-bold">
                      TOUCH TO NAVIGATE
                    </span>
                    <span className="text-[8px] block font-mono text-zinc-400 uppercase tracking-widest mt-0.5">
                      Open in official Google Maps app
                    </span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-studio-gold ml-2 shrink-0" />
                </div>
              </a>

              {/* Fine corner crosshairs to represent scientific precision */}
              <div className="absolute top-4 left-4 w-4 h-[1px] bg-studio-gold/35" />
              <div className="absolute top-4 left-4 h-4 w-[1px] bg-studio-gold/35" />
              <div className="absolute top-4 right-4 w-4 h-[1px] bg-studio-gold/35" />
              <div className="absolute top-4 right-4 h-4 w-[1px] bg-studio-gold/35" />
              <div className="absolute bottom-4 left-4 w-4 h-[1px] bg-studio-gold/35" />
              <div className="absolute bottom-4 left-4 h-4 w-[1px] bg-studio-gold/35" />
              <div className="absolute bottom-4 right-4 w-4 h-[1px] bg-studio-gold/35" />
              <div className="absolute bottom-4 right-4 h-4 w-[1px] bg-studio-gold/35" />

              {/* Status overlay badge */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-zinc-950/90 border border-zinc-800/80 rounded-full flex items-center gap-1.5 backdrop-blur-md">
                <div className="w-1.5 h-1.5 bg-studio-gold rounded-full animate-ping" />
                <span className="font-mono text-[8px] text-zinc-400 uppercase tracking-widest">
                  84R3+RM GPS ONLINE
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
