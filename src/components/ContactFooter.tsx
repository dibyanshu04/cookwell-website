import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import {
  BOOKING_CHANNELS,
  OPERATING_HOURS,
  PAYMENT_METHODS,
  SITE_META,
} from '../data/hotelData';
import type { BookingTab } from './BookingModal';

function InstagramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 text-[#fd8019]"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface ContactFooterProps {
  onOpenBooking: (tab?: BookingTab) => void;
}

export function ContactFooter({ onOpenBooking }: ContactFooterProps) {
  return (
    <footer id="contact" className="bg-[#110e13] pb-24 pt-16 sm:pb-14 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Location & Landmarks */}
          <div className="lg:col-span-5">
            <img
              src="/images/cookwell-logo.webp"
              alt="Cookwell Hotel HC Royal Crest Logo"
              width={520}
              height={175}
              loading="lazy"
              decoding="async"
              className="mb-4 h-12 w-auto object-contain"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#fd8019]">
              Location &amp; Contact · Est. {SITE_META.established}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#f8f3eb] sm:text-4xl">
              {SITE_META.fullName}
            </h2>

            <div className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-[#c8c0b5]">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#fd8019]" aria-hidden="true" />
              <p>{SITE_META.address}</p>
            </div>

            <div className="mt-5 space-y-2.5 rounded-2xl border border-white/[0.07] bg-[#19151b] p-4">
              {SITE_META.landmarks.map((lm) => (
                <div
                  key={lm.label}
                  className="flex items-center justify-between gap-4 text-xs"
                >
                  <span className="text-[#c8c0b5]">{lm.label}</span>
                  <span className="font-semibold text-[#ff9a42]">{lm.distance}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE_META.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#fd8019] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#141116] transition hover:bg-[#ff9a42]"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Directions</span>
              </a>
              <a
                href={SITE_META.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#f4efe6] transition hover:border-[#fd8019]/50 hover:text-[#fd8019]"
              >
                <InstagramGlyph />
                <span>{SITE_META.instagram.handle}</span>
              </a>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="lg:col-span-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#fd8019]">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>Operating Hours</span>
            </h3>
            <div className="mt-4 space-y-3">
              {OPERATING_HOURS.map((slot) => (
                <div
                  key={slot.title}
                  className="rounded-2xl border border-white/[0.06] bg-[#19151b] px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#f4efe6]">{slot.title}</span>
                    <span className="text-xs font-semibold text-[#fd8019]">{slot.hours}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#9b948a]">{slot.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Phones & Direct Booking */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#fd8019]">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Direct Desks</span>
            </h3>
            <div className="mt-4 space-y-2.5">
              {SITE_META.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={phone.href}
                  className="block rounded-2xl border border-white/[0.06] bg-[#19151b] px-4 py-3 transition hover:border-[#fd8019]/45"
                >
                  <span className="block text-[11px] text-[#9b948a]">{phone.label}</span>
                  <span className="mt-0.5 block text-sm font-semibold text-[#f4efe6]">
                    {phone.display}
                  </span>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking('table')}
              className="mt-4 w-full cursor-pointer rounded-full border border-[#fd8019]/45 bg-[#fd8019]/10 py-3 text-xs font-semibold uppercase tracking-wider text-[#ffb978] transition hover:bg-[#fd8019] hover:text-[#141116]"
            >
              WhatsApp Concierge
            </button>

            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9b948a]">
                Booking Partners
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {BOOKING_CHANNELS.map((ch) => (
                  <a
                    key={ch.name}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-[11px] text-[#c8c0b5] hover:border-[#fd8019]/40 hover:text-[#fd8019]"
                  >
                    <span>{ch.name}</span>
                    <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-xs text-[#8f887d] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_META.fullName}. Simlia (Simaliya), Ratu, Ranchi.
          </p>
          <p>Payments: {PAYMENT_METHODS.join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
}
