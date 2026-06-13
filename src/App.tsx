import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Portfolio from './components/Portfolio';
import About from './components/About';
import AchievementsIndia from './components/AchievementsIndia';
import StudioMap from './components/StudioMap';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import StudioGallery from './components/StudioGallery';
import FAQ from './components/FAQ';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import RegistryDrawer from './components/RegistryDrawer';
import FloatingContacts from './components/FloatingContacts';
import { BookingRequest, PortfolioItem } from './types';

// Pre-seeded high-end custom dummy bookings to populate initial view
const INITIAL_DEMO_BOOKINGS: BookingRequest[] = [
  {
    id: 'AUR-781039',
    name: 'Viscountess Isabella Sterling',
    phone: '+1 (415) 555-0101',
    email: 'isabella.sterling@grandeur.uk',
    idea: 'Detailed anatomical celestial solar coordinates overlay, with fine-line micro geometric stars, placed on upper spinal column starting from cervical and tracing down.',
    placement: 'Shoulder / Back',
    budget: '$3,000+ (Full back/sleeve masterpieces)',
    preferredDate: '2026-07-15',
    createdAt: 'June 10, 2026, 04:30 PM',
    status: 'Accepted',
  },
  {
    id: 'AUR-493201',
    name: 'Harrison Finch',
    phone: '+1 (212) 555-0130',
    email: 'harrison@finchfinearts.com',
    idea: 'Classical neoclassical Greek marble bust study blended with geometric vectors and abstract structural gold ink splashes, on left inner forearm.',
    placement: 'Forearm / Arm',
    budget: '$1,200 - $3,000 (Detailed half-sleeve)',
    preferredDate: '2026-06-28',
    createdAt: 'June 11, 2026, 11:15 AM',
    status: 'Pending Review',
  }
];

export default function App() {
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [isRegistryOpen, setIsRegistryOpen] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState<PortfolioItem | null>(null);

  const handleSelectDesign = (item: PortfolioItem) => {
    setSelectedDesign(item);
    
    // Smooth scroll down to `#book` registry section
    setTimeout(() => {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // Load from localStorage or initial pre-seed
  useEffect(() => {
    const stored = localStorage.getItem('aureum_bookings');
    if (stored) {
      try {
        setBookings(JSON.parse(stored));
      } catch (err) {
        setBookings(INITIAL_DEMO_BOOKINGS);
      }
    } else {
      setBookings(INITIAL_DEMO_BOOKINGS);
      localStorage.setItem('aureum_bookings', JSON.stringify(INITIAL_DEMO_BOOKINGS));
    }
  }, []);

  const handleNewBooking = (booking: BookingRequest) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem('aureum_bookings', JSON.stringify(updated));
  };

  const handleUpdateStatus = (id: string, status: BookingRequest['status']) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(updated);
    localStorage.setItem('aureum_bookings', JSON.stringify(updated));
  };

  return (
    <div className="bg-studio-black text-studio-white selection:bg-studio-gold selection:text-studio-black overflow-hidden font-sans">
      {/* Luxury Navigation Header */}
      <Header
        onOpenRegistry={() => setIsRegistryOpen(true)}
        registryCount={bookings.filter((b) => b.status === "Pending Review").length}
      />

      {/* Structured Sections */}
      <main>
        {/* Section 01: Hero and cinematic intro background */}
        <Hero />

        {/* Section 02: Trust indicators stats */}
        <Trust />

        {/* Section 03: Profile story and philosophy */}
        <About />

        {/* Section 03.5: Prestigious achievements & national credentials across India */}
        <AchievementsIndia />

        {/* Section 04: Curated artwork gallery portfolio */}
        <Portfolio onSelectItem={handleSelectDesign} />

        {/* Section 05: Minimal timeline process roadmap */}
        <Process />

        {/* Section 06: Client testimonials carousel */}
        <Testimonials />

        {/* Section 07: Live-interactive studio experience gallery */}
        <StudioGallery />

        {/* Section 10: High-fidelity booking form */}
        <BookingForm onNewBooking={handleNewBooking} selectedDesign={selectedDesign} />

        {/* Section 09.5: Studio Locations Interactive map */}
        <StudioMap />

        {/* Section 09: Dynamic accordion FAQs */}
        <FAQ />
      </main>

      {/* Section 11: Coordinates minimal luxury footer */}
      <Footer onOpenRegistry={() => setIsRegistryOpen(true)} />

      {/* Secret luxury administrative drawer log */}
      <RegistryDrawer
        isOpen={isRegistryOpen}
        onClose={() => setIsRegistryOpen(false)}
        bookings={bookings}
        onDeleteBooking={handleDeleteBooking}
        onUpdateStatus={handleUpdateStatus}
      />

      {/* Floating Instagram & WhatsApp Contacts */}
      <FloatingContacts />
    </div>
  );
}
