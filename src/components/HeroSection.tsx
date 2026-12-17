import { ArrowRight, Clock, MapPin, Star, UtensilsCrossed } from 'lucide-react';
import { RATINGS, SITE_META } from '../data/hotelData';
import { TOTAL_MENU_ITEMS } from '../data/menuData';
import type { BookingTab } from './BookingModal';

interface HeroSectionProps {
  onOpenBooking: (tab?: BookingTab) => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#141116]"
    >
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-rooftop.webp"
          alt="Pie of Sky open-air rooftop lounge at twilight above Cookwell Hotel Ranchi"
          width={1440}
          height={810}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141116] via-[#141116]/65 to-[#141116]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141116]/95 via-[#141116]/72 to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-4">
            <img
              src="/images/cookwell-logo.webp"
              alt="Cookwell Hotel Royal HC Monogram"
              width={520}
              height={175}
              loading="eager"
              decoding="async"
              className="h-14 w-auto object-contain sm:h-16"
            />
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#fd8019]/40 bg-[#1d191e]/90 px-3.5 py-1.5 text-xs font-medium text-[#ffb978] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#fd8019]" aria-hidden="true" />
              <span>Near MS Dhoni&apos;s Farm House · Simlia, Ratu, Ranchi · Est. {SITE_META.established}</span>
            </div>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#f8f3eb] sm:text-5xl lg:text-6xl">
            Cookwell Hotel &amp;{' '}
            <span className="italic text-[#fd8019]">Pie of Sky Lounge</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#d6cdc6] sm:text-lg">
            {SITE_META.tagline} Enjoy freshly prepared multi-cuisine dining, cast-iron
            sizzlers, and warm hospitality on Ranchi Ring Road (NH 39).
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <button
              type="button"
              onClick={() => onOpenBooking('table')}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#fd8019] px-6 py-3.5 text-sm font-semibold text-[#141116] shadow-lg shadow-[#fd8019]/20 transition hover:bg-[#ff9a42] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6f1ea] sm:w-auto"
            >
              <span>Reserve a Table</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#menu"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-[#1d191e]/85 px-6 py-3.5 text-sm font-semibold text-[#f6f1ea] backdrop-blur-sm transition hover:border-[#fd8019]/60 hover:text-[#fd8019] sm:w-auto"
            >
              <UtensilsCrossed className="h-4 w-4 text-[#fd8019]" aria-hidden="true" />
              <span>Full Menu ({TOTAL_MENU_ITEMS} Dishes)</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking('room')}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#fd8019]/35 bg-transparent px-5 py-3.5 text-sm font-medium text-[#ffb978] transition hover:bg-[#fd8019]/10 sm:w-auto"
            >
              <span>Book Rooms · From ₹1,349</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-3 lg:grid-cols-4">
          {RATINGS.map((badge) => (
            <a
              key={badge.platform}
              href={badge.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[#1d191e]/85 p-3.5 backdrop-blur-md transition hover:border-[#fd8019]/50 sm:flex-row sm:items-center sm:px-4"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#aba2a8]">
                  {badge.platform}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#f6f1ea] sm:text-sm">
                  {badge.detail}
                </p>
              </div>
              <div className="inline-flex w-fit items-center gap-1 rounded-full bg-[#fd8019]/15 px-2.5 py-1 text-xs font-bold text-[#ff9a42]">
                <Star className="h-3.5 w-3.5 fill-[#fd8019] text-[#fd8019]" aria-hidden="true" />
                <span>{badge.score}</span>
              </div>
            </a>
          ))}

          <div className="flex flex-col justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[#1d191e]/85 p-3.5 backdrop-blur-md sm:flex-row sm:items-center sm:px-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#aba2a8]">
                Open Daily
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#f6f1ea] sm:text-sm">
                7:00 AM – 11:00 PM
              </p>
              <p className="text-[11px] text-[#aba2a8]">Rooftop &amp; Bar Coming Soon</p>
            </div>
            <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-[#fd8019] sm:flex">
              <Clock className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
