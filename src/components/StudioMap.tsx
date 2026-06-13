import { Compass, ExternalLink } from 'lucide-react';

export default function StudioMap() {
  const current = {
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
  };

  return (
    <section id="locations" className="py-24 bg-studio-black relative overflow-hidden border-t border-zinc-900">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[450px] h-[450px] bg-studio-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-studio-gold/3 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Headings */}
        <div className="text-center mb-12 flex flex-col items-center gap-4">
          <div className="flex justify-center items-center gap-2">
            <span className="h-[1px] w-8 bg-studio-gold" />
            <p className="text-xs uppercase tracking-[0.3em] font-mono text-studio-gold font-semibold">
              STUDIO ATLAS
            </p>
            <span className="h-[1px] w-8 bg-studio-gold" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-widest text-studio-white leading-tight">
            OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-studio-white via-studio-gold to-studio-white">LOCATION</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#A3A3A3] font-sans max-w-xl leading-relaxed tracking-wide text-center mt-2">
            Visit our premium Tumkur atelier for absolute sterility and world-class custom tattooing. Located at {current.address} ({current.landmark}).
          </p>
        </div>

        {/* Map Viewer Panel - Streamlined full width */}
        <div className="border border-zinc-900 bg-zinc-950 p-2 relative group overflow-hidden h-[450px] w-full max-w-4xl mx-auto">
          {/* Ambient gold glow highlight on container */}
          <div className="absolute inset-0 border border-studio-gold/10 group-hover:border-studio-gold/30 transition-all duration-500 pointer-events-none" />
          
          <div className="w-full h-full relative overflow-hidden bg-zinc-900/50 group/map-inner">
            <div className="w-full h-full absolute inset-0">
              <iframe
                src={current.embedUrl}
                className="w-full h-full border-0 grayscale invert contrast-[1.1] opacity-60 group-hover/map-inner:opacity-85 transition-all duration-700"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                title={`Surya Tattoo - Map location for ${current.name}`}
              />
            </div>

            {/* Glassmorphic Tap Interception Layer */}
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
                    Open in Google Maps App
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
                {current.plusCode.split(' ')[0]} GPS ONLINE
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
