import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone, X } from 'lucide-react';
import { BOOKING_CHANNELS, ROOM_CATEGORIES, SITE_META } from '../data/hotelData';

export type BookingTab = 'table' | 'room' | 'banquet';

interface BookingModalProps {
  isOpen: boolean;
  initialTab: BookingTab;
  presetRoom?: string;
  onClose: () => void;
}

function getTodayLocalDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function BookingModal({
  isOpen,
  initialTab,
  presetRoom,
  onClose,
}: BookingModalProps) {
  const today = getTodayLocalDate();
  const [tab, setTab] = useState<BookingTab>(initialTab);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [date, setDate] = useState(today);
  const [guests, setGuests] = useState(initialTab === 'banquet' ? '40' : '2');
  const [seatingArea, setSeatingArea] = useState('Indoor Family Restaurant');
  const [timeSlot, setTimeSlot] = useState('7:30 PM');
  const [roomType, setRoomType] = useState(presetRoom || ROOM_CATEGORIES[0].name);
  const [nights, setNights] = useState('1');
  const [occasion, setOccasion] = useState('Birthday Party');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTab(initialTab);
    if (presetRoom) setRoomType(presetRoom);
    if (initialTab === 'banquet') setGuests('40');
    else setGuests('2');
  }, [initialTab, presetRoom]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildWhatsAppMessage = () => {
    const header =
      tab === 'table'
        ? 'Hello Cookwell & Pie of Sky Lounge! I would like to reserve a table.'
        : tab === 'room'
          ? 'Hello Cookwell Hotel! I would like to inquire about a room booking.'
          : 'Hello Cookwell Banquet Team! I would like to inquire about hosting an event.';

    const details = [
      guestName ? `Name: ${guestName}` : null,
      guestPhone ? `Contact: ${guestPhone}` : null,
      tab === 'table' ? `Seating: ${seatingArea}` : null,
      tab === 'table' ? `Preferred Time: ${timeSlot}` : null,
      tab === 'room' ? `Room Category: ${roomType}` : null,
      tab === 'room' ? `Nights: ${nights}` : null,
      tab === 'banquet' ? `Occasion: ${occasion}` : null,
      date ? `Date: ${date}` : null,
      guests ? `Guests: ${guests}` : null,
      notes ? `Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `${header}\n\n${details || 'Please share current availability and rates.'}`;
  };

  const whatsappUrl = `https://wa.me/${SITE_META.primaryWhatsApp}?text=${encodeURIComponent(
    buildWhatsAppMessage()
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-[#fd8019]/30 bg-[#19151b] p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/cookwell-logo.webp"
              alt="Cookwell Hotel Logo"
              width={520}
              height={175}
              className="h-9 w-auto object-contain"
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#fd8019]">
                Instant WhatsApp Concierge
              </p>
              <h2
                id="booking-modal-title"
                className="mt-0.5 font-display text-2xl font-semibold text-[#f8f3eb] sm:text-3xl"
              >
                Reserve Your Experience
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation dialog"
            className="rounded-full border border-white/10 p-2 text-[#b7afa4] hover:border-[#fd8019]/50 hover:text-[#f4efe6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/[0.08] bg-[#141116] p-1.5">
          {[
            { id: 'table' as BookingTab, label: 'Table / Lounge' },
            { id: 'room' as BookingTab, label: 'Hotel Room' },
            { id: 'banquet' as BookingTab, label: 'Banquet (80)' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer rounded-xl py-2 text-xs font-semibold transition ${
                tab === item.id
                  ? 'bg-[#fd8019] text-[#141116]'
                  : 'text-[#b7afa4] hover:text-[#f4efe6]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <form
          className="mt-5 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
          }}
        >
          <div className="grid gap-3.5 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#cfc7bc]">Your Name</span>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g., Aarav Singh"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141116] px-3.5 py-2.5 text-base text-[#f4efe6] placeholder:text-[#6f6960] focus:border-[#fd8019] focus:outline-none sm:text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#cfc7bc]">Phone Number</span>
              <input
                type="tel"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="+91 ..."
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141116] px-3.5 py-2.5 text-base text-[#f4efe6] placeholder:text-[#6f6960] focus:border-[#fd8019] focus:outline-none sm:text-sm"
              />
            </label>
          </div>

          {tab === 'table' && (
            <div className="grid gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[#cfc7bc]">Dining Preference</span>
                <select
                  value={seatingArea}
                  onChange={(e) => setSeatingArea(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141116] px-3.5 py-2.5 text-base text-[#f4efe6] focus:border-[#fd8019] focus:outline-none sm:text-sm"
                >
                  <option>Indoor Family Restaurant</option>
                  <option>Takeaway / Direct Delivery</option>
                  <option>Rooftop Lounge &amp; Bar (Coming Soon — Notify Me)</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#cfc7bc]">Preferred Time</span>
                <input
                  type="text"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  placeholder="7:30 PM"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141116] px-3.5 py-2.5 text-base text-[#f4efe6] focus:border-[#fd8019] focus:outline-none sm:text-sm"
                />
              </label>
            </div>
          )}

          {tab === 'room' && (
            <div className="grid gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[#cfc7bc]">Room Category</span>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141116] px-3.5 py-2.5 text-base text-[#f4efe6] focus:border-[#fd8019] focus:outline-none sm:text-sm"
                >
                  {ROOM_CATEGORIES.map((room) => (
                    <option key={room.id} value={room.name}>
                      {room.name} ({room.startingRate})
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#cfc7bc]">Number of Nights</span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={nights}
                  onChange={(e) => setNights(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141116] px-3.5 py-2.5 text-base text-[#f4efe6] focus:border-[#fd8019] focus:outline-none sm:text-sm"
                />
              </label>
            </div>
          )}

          {tab === 'banquet' && (
            <label className="block">
              <span className="text-xs font-medium text-[#cfc7bc]">Event / Occasion</span>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141116] px-3.5 py-2.5 text-base text-[#f4efe6] focus:border-[#fd8019] focus:outline-none sm:text-sm"
              >
                <option>Birthday Party</option>
                <option>Anniversary Celebration</option>
                <option>Wedding Reception / Engagement</option>
                <option>Corporate Lunch / Meeting</option>
                <option>Private Gathering / DJ Night</option>
              </select>
            </label>
          )}

          <div className="grid gap-3.5 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#cfc7bc]">
                {tab === 'room' ? 'Check-in Date (from 12:00 PM)' : 'Date'}
              </span>
              <input
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141116] px-3.5 py-2.5 text-base text-[#f4efe6] [color-scheme:dark] focus:border-[#fd8019] focus:outline-none sm:text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#cfc7bc]">
                {tab === 'banquet' ? 'Expected Guests (up to 80)' : 'Number of Guests'}
              </span>
              <input
                type="number"
                min={1}
                max={tab === 'banquet' ? 80 : 25}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141116] px-3.5 py-2.5 text-base text-[#f4efe6] focus:border-[#fd8019] focus:outline-none sm:text-sm"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#cfc7bc]">Special Requests (Optional)</span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                tab === 'banquet'
                  ? 'e.g., Veg + Non-Veg buffet setup, cake table...'
                  : 'e.g., Family table for 4, birthday setup, extra bed request...'
              }
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#141116] px-3.5 py-2 text-base text-[#f4efe6] placeholder:text-[#6f6960] focus:border-[#fd8019] focus:outline-none sm:text-sm"
            />
          </label>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="submit"
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#fd8019] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#141116] transition hover:bg-[#ff9a42]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send on WhatsApp ({SITE_META.phones[0].display})</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 py-3 text-xs font-medium text-[#e9e1d4] transition hover:border-[#fd8019]/50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Note</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Partner Quick Links */}
        <div className="mt-6 border-t border-white/[0.08] pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#a69f95]">
            <span>Or book directly via partner platforms:</span>
            <a
              href={SITE_META.phones[1].href}
              className="inline-flex items-center gap-1 text-[#fd8019] hover:underline"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              <span>{SITE_META.phones[1].display}</span>
            </a>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {tab === 'table' ? (
              <>
                <a
                  href="https://www.eazydiner.com/ranchi/cookwell-hotel-restaurant-simaliya-ranchi-685500"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#fd8019]/35 bg-[#fd8019]/10 px-3.5 py-1.5 text-xs font-medium text-[#ffb978]"
                >
                  <span>EazyDiner (10–30% Off)</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://www.zomato.com/ranchi/cookwell-restaurant-6-ratu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-medium text-[#d8d0c5] hover:border-[#fd8019]/40"
                >
                  <span>Zomato Delivery &amp; Dining</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </>
            ) : (
              BOOKING_CHANNELS.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-medium text-[#d8d0c5] hover:border-[#fd8019]/40"
                >
                  <span>{ch.label}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
