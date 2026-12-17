import { useState } from 'react';
import {
  CalendarHeart,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PartyPopper,
  Users,
} from 'lucide-react';
import { BANQUET_DETAILS } from '../data/hotelData';
import type { BookingTab } from './BookingModal';

interface BanquetSectionProps {
  onOpenBooking: (tab?: BookingTab) => void;
}

const BANQUET_SLIDES = [
  {
    src: '/images/banquet-interior.webp',
    alt: 'Cookwell 1,200 sq. ft. air-conditioned indoor banquet hall with recessed lighting and plush seating',
    label: '1,200 sq. ft. AC Indoor Banquet Hall',
  },
  {
    src: '/images/banquet-buffet.webp',
    alt: 'Customizable in-house multi-cuisine buffet setup for Cookwell banquet events',
    label: 'In-House Multi-Cuisine Buffet Setup',
  },
];

export function BanquetSection({ onOpenBooking }: BanquetSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = BANQUET_SLIDES[slideIndex];

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + BANQUET_SLIDES.length) % BANQUET_SLIDES.length);
  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % BANQUET_SLIDES.length);

  return (
    <section id="banquet" className="border-b border-white/[0.06] bg-[#141116] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#1d191e]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141116]">
                <img
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141116]/90 to-transparent"
                  aria-hidden="true"
                />

                {/* Slide Label */}
                <span className="absolute bottom-3 left-3 rounded-full border border-[#fd8019]/45 bg-[#141116]/85 px-3 py-1 text-[11px] font-medium text-[#ffb978] backdrop-blur-sm sm:bottom-4 sm:left-4">
                  {currentSlide.label}
                </span>

                {/* Carousel Controls */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 sm:bottom-4 sm:right-4">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous banquet photo"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#141116]/80 text-[#f6f1ea] backdrop-blur-sm transition hover:border-[#fd8019] hover:text-[#fd8019]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next banquet photo"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#141116]/80 text-[#f6f1ea] backdrop-blur-sm transition hover:border-[#fd8019] hover:text-[#fd8019]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Dot Indicators */}
                <div className="absolute left-3 top-3 flex gap-1.5 sm:left-4 sm:top-4">
                  {BANQUET_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`View ${slide.label}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        idx === slideIndex ? 'w-6 bg-[#fd8019]' : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 border-t border-white/[0.08] bg-[#19151b]/95 p-3 text-center sm:p-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#a69f95] sm:text-[11px]">Space</p>
                  <p className="mt-0.5 font-display text-base font-semibold text-[#fd8019] sm:text-xl">
                    {BANQUET_DETAILS.area}
                  </p>
                </div>
                <div className="border-x border-white/[0.07] px-1">
                  <p className="text-[10px] uppercase tracking-wider text-[#a69f95] sm:text-[11px]">Capacity</p>
                  <p className="mt-0.5 font-display text-base font-semibold text-[#f4efe6] sm:text-xl">
                    {BANQUET_DETAILS.capacity}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#a69f95] sm:text-[11px]">Comfort</p>
                  <p className="mt-0.5 font-display text-base font-semibold text-[#f4efe6] sm:text-xl">
                    Full AC
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#fd8019]">
              Indoor Banquet Hall &amp; Celebrations
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f8f3eb] sm:text-4xl lg:text-5xl">
              Intimate Gatherings, Receptions &amp; Corporate Hosting
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#b7afa4] sm:text-base">
              Host up to 80 guests inside our fully air-conditioned 1,200 sq. ft. indoor
              banquet hall — complete with customizable multi-cuisine catering, tailored
              buffet setups, and overnight suites right upstairs for out-of-town family.
            </p>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.07] bg-[#1d191e] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#fd8019]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Occasions Hosted</span>
                </div>
                <ul className="mt-3.5 space-y-2 text-xs text-[#dfd8cd]">
                  {BANQUET_DETAILS.occasions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fd8019]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#1d191e] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#fd8019]">
                  <PartyPopper className="h-4 w-4" aria-hidden="true" />
                  <span>Catering &amp; Event Nights</span>
                </div>
                <ul className="mt-3.5 space-y-2 text-xs text-[#dfd8cd]">
                  {BANQUET_DETAILS.services.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fd8019]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => onOpenBooking('banquet')}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#fd8019] px-6 py-3.5 text-sm font-semibold text-[#141116] transition hover:bg-[#ff9a42] sm:w-auto"
              >
                <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                <span>Request Banquet Quote on WhatsApp</span>
              </button>
              <a
                href="tel:+917260023549"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#f4efe6] transition hover:border-[#fd8019]/50 hover:text-[#fd8019] sm:w-auto"
              >
                Events Desk: +91 72600 23549
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
