import { ExternalLink, Flame, Music, Sparkles, Tag, Truck } from 'lucide-react';
import { DINING_OFFERS, PAYMENT_METHODS, SERVICE_MODES, SITE_META } from '../data/hotelData';
import type { BookingTab } from './BookingModal';

interface LoungeShowcaseProps {
  onOpenBooking: (tab?: BookingTab) => void;
}

export function LoungeShowcase({ onOpenBooking }: LoungeShowcaseProps) {
  return (
    <section id="lounge" className="border-b border-white/[0.06] bg-[#18141a] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#fd8019]">
              Pie of Sky Lounge &amp; Family Restaurant
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f8f3eb] sm:text-4xl lg:text-5xl">
              Three Floors of Dining, Sizzlers &amp; Open-Air Evenings
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#b7afa4] lg:col-span-5 sm:text-base">
            Spanning Ground, 1st &amp; 2nd Floors on NH 39 — step seamlessly from our
            indoor family dining room to Ranchi&apos;s open-air{' '}
            <span className="font-medium text-[#f4efe6]">Pie of Sky</span> terrace for
            cast-iron sizzlers, live music, and Sunday DJ nights.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-[#1d191e]">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#141116]">
              <img
                src="/images/menu/specials-sizzlers.webp"
                alt="Cookwell special grilled platter and cast-iron sizzlers at Pie of Sky Lounge"
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1d191e] via-[#1d191e]/60 to-transparent p-6 pt-16">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fd8019]/40 bg-[#141116]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#ff9a42]">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  Signature Sizzlers &amp; Grills
                </span>
                <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#f8f3eb]">
                  Pie of Sky Open-Air Terrace
                </h3>
                <p className="mt-1 text-sm text-[#c8c0b5]">
                  Open 10:00 AM – 11:00 PM · Cottage Cheese &amp; Chinese Sizzlers, Butter
                  Garlic Prawns, Tandoori Platters &amp; Sunday DJ Nights.
                </p>
              </div>
            </div>
          </article>

          <article className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-[#1d191e]">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#141116]">
              <img
                src="/images/dining-hall.webp"
                alt="Cookwell multi-cuisine indoor family dining hall in Simlia, Ratu, Ranchi"
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1d191e] via-[#1d191e]/60 to-transparent p-6 pt-16">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fd8019]/40 bg-[#141116]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#ff9a42]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Handi Biryani &amp; Craft Coolers
                </span>
                <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#f8f3eb]">
                  Multi-Cuisine Family Kitchen
                </h3>
                <p className="mt-1 text-sm text-[#c8c0b5]">
                  Open 7:00 AM – 11:00 PM · Approx. {SITE_META.diningCostForTwo}. Desi
                  Chicken Dehati, Mutton Rogan Josh, Virgin Mojito &amp; Blue Lagoon.
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Active Dining Offers */}
        <div className="mt-8 rounded-3xl border border-[#fd8019]/25 bg-gradient-to-br from-[#241a18] via-[#1d191e] to-[#111319] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#fd8019]/15 text-[#fd8019]">
                <Tag className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#f8f3eb]">
                  Current Dining Offers &amp; Lounge Nights
                </h3>
                <p className="mt-1 text-sm text-[#c2b9ad]">
                  Flat 10% off on food bills &amp; up to 30% off on select bank cards via
                  partner dining platforms.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking('table')}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#fd8019]/45 bg-[#fd8019]/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#ffb978] transition hover:bg-[#fd8019] hover:text-[#141116]"
            >
              <Music className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Book Weekend / DJ Night Table</span>
            </button>
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
            {DINING_OFFERS.map((offer) => (
              <a
                key={offer.partner}
                href={offer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#141116]/60 p-4 transition hover:border-[#fd8019]/50"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#fd8019]">
                    {offer.partner}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#f4efe6]">{offer.headline}</p>
                  <p className="mt-0.5 text-xs text-[#a69f95]">{offer.subline}</p>
                </div>
                <ExternalLink
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#a69f95] transition group-hover:text-[#fd8019]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          <div className="mt-6 grid gap-4 border-t border-white/[0.08] pt-5 text-xs text-[#b5ada2] lg:grid-cols-2">
            <div className="flex flex-wrap items-center gap-2">
              <Truck className="h-4 w-4 shrink-0 text-[#fd8019]" aria-hidden="true" />
              <span className="font-semibold text-[#e6dfd4]">Service Modes:</span>
              <span>{SERVICE_MODES.join(' · ')}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              <span className="font-semibold text-[#e6dfd4]">Accepted Payments:</span>
              <span>{PAYMENT_METHODS.join(' · ')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
