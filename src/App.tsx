import { Suspense, lazy, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BanquetSection } from './components/BanquetSection';
import type { BookingTab } from './components/BookingModal';
import { ContactFooter } from './components/ContactFooter';
import { FaqSection } from './components/FaqSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LoungeShowcase } from './components/LoungeShowcase';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { RoomsSection } from './components/RoomsSection';
import { StorySection } from './components/StorySection';
import { SITE_META } from './data/hotelData';

const BookingModal = lazy(() => import('./components/BookingModal'));

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<BookingTab>('table');
  const [presetRoom, setPresetRoom] = useState<string | undefined>(undefined);

  const openBooking = (tab: BookingTab = 'table', roomName?: string) => {
    setModalTab(tab);
    setPresetRoom(roomName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#141116] text-[#f4efe6]">
      <Navbar onOpenBooking={(tab) => openBooking(tab)} />

      <main>
        <HeroSection onOpenBooking={(tab) => openBooking(tab)} />
        <LoungeShowcase onOpenBooking={(tab) => openBooking(tab)} />
        <StorySection />
        <GallerySection />
        <MenuSection onOpenBooking={(tab) => openBooking(tab)} />
        <RoomsSection onOpenBooking={(tab, room) => openBooking(tab, room)} />
        <BanquetSection onOpenBooking={(tab) => openBooking(tab)} />
        <FaqSection />
      </main>

      <ContactFooter onOpenBooking={(tab) => openBooking(tab)} />

      {/* Mobile Sticky Action Bar for Instant Booking & Call */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-white/10 bg-[#141116]/95 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <a
          href={SITE_META.phones[0].href}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] py-2.5 text-xs font-semibold text-[#f4efe6]"
        >
          <Phone className="h-3.5 w-3.5 text-[#fd8019]" aria-hidden="true" />
          <span>Call Desk</span>
        </a>
        <button
          type="button"
          onClick={() => openBooking('table')}
          className="inline-flex flex-[1.4] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#fd8019] py-2.5 text-xs font-semibold text-[#141116]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reserve / Book</span>
        </button>
      </div>

      {modalOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={modalOpen}
            initialTab={modalTab}
            presetRoom={presetRoom}
            onClose={() => setModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
