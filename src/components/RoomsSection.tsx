import { useState } from 'react';
import {
  BedDouble,
  Check,
  ExternalLink,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import {
  BOOKING_CHANNELS,
  HOTEL_POLICIES,
  IN_ROOM_AMENITIES,
  PROPERTY_FACILITIES,
  ROOM_CATEGORIES,
  SITE_META,
} from '../data/hotelData';
import type { BookingTab } from './BookingModal';

interface RoomsSectionProps {
  onOpenBooking: (tab?: BookingTab, presetRoom?: string) => void;
}

type InfoTab = 'amenities' | 'facilities' | 'policies';

export function RoomsSection({ onOpenBooking }: RoomsSectionProps) {
  const [infoTab, setInfoTab] = useState<InfoTab>('amenities');

  return (
    <section id="rooms" className="border-b border-white/[0.06] bg-[#18141a] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#fd8019]">
              Boutique Accommodations · 24-Hour Front Desk
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f8f3eb] sm:text-4xl lg:text-5xl">
              Rest Easy Near Ranchi Ring Road
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b7afa4] sm:text-base">
              Nightly stays starting around{' '}
              <span className="font-semibold text-[#f4efe6]">{SITE_META.roomStartingRate}</span>.
              24-hour check-in, 24-hour security, high-speed 25+ Mbps Wi-Fi, and airport access
              just ~11.7 km away.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BOOKING_CHANNELS.map((channel) => (
              <a
                key={channel.name}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#15151c] px-3.5 py-2 text-xs font-medium text-[#d8d0c5] transition hover:border-[#fd8019]/50 hover:text-[#fd8019]"
              >
                <span>{channel.name}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ROOM_CATEGORIES.map((room) => (
            <article
              key={room.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#1d191e] transition hover:border-[#fd8019]/40"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#141116]">
                <img
                  src={room.image}
                  alt={room.imageAlt}
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-4 top-4 rounded-full border border-[#fd8019]/45 bg-[#141116]/85 px-3 py-1 text-xs font-semibold text-[#ff9a42] backdrop-blur-sm">
                  {room.startingRate}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#fd8019]">
                  {room.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#f8f3eb]">
                  {room.name}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#a69f95]">
                  <BedDouble className="h-3.5 w-3.5 text-[#fd8019]" aria-hidden="true" />
                  <span>{room.bedding}</span>
                </p>
                <p className="mt-1 text-xs text-[#c8c0b5]">{room.occupancy}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#b7afa4]">{room.description}</p>

                <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4 text-xs text-[#d8d0c5]">
                  {room.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fd8019]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenBooking('room', room.name)}
                    className="w-full cursor-pointer rounded-full border border-[#fd8019]/50 bg-[#fd8019]/10 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#ffb978] transition hover:bg-[#fd8019] hover:text-[#141116]"
                  >
                    Inquire / Book {room.name}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Tabbed Amenities, Facilities & House Rules */}
        <div className="mt-10 rounded-3xl border border-white/[0.08] bg-[#19151b] p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-white/[0.07] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#f8f3eb]">
                Amenities, Accessibility &amp; House Rules
              </h3>
              <p className="mt-1 text-xs text-[#a69f95] sm:text-sm">
                Complete hotel specification &amp; guest policy sheet · FabHotel Booking Desk:{' '}
                <a
                  href={SITE_META.phones[2].href}
                  className="font-semibold text-[#fd8019] hover:underline"
                >
                  {SITE_META.phones[2].display}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Hotel information">
              {[
                { id: 'amenities' as InfoTab, label: `In-Room (${IN_ROOM_AMENITIES.length})` },
                { id: 'facilities' as InfoTab, label: `Property & Access (${PROPERTY_FACILITIES.length})` },
                { id: 'policies' as InfoTab, label: 'House Rules & Policies' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={infoTab === tab.id}
                  onClick={() => setInfoTab(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition ${
                    infoTab === tab.id
                      ? 'bg-[#fd8019] text-[#141116] font-semibold'
                      : 'border border-white/10 bg-white/[0.03] text-[#c8c0b5] hover:border-[#fd8019]/40'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {infoTab === 'amenities' && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {IN_ROOM_AMENITIES.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.05] bg-[#181820]/70 px-3.5 py-2.5 text-xs text-[#e3dcd1]"
                >
                  <Wifi className="h-3.5 w-3.5 shrink-0 text-[#fd8019]" aria-hidden="true" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          )}

          {infoTab === 'facilities' && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PROPERTY_FACILITIES.map((facility) => (
                <div
                  key={facility}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.05] bg-[#181820]/70 px-3.5 py-2.5 text-xs text-[#e3dcd1]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#fd8019]" aria-hidden="true" />
                  <span>{facility}</span>
                </div>
              ))}
            </div>
          )}

          {infoTab === 'policies' && (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {HOTEL_POLICIES.map((policy) => (
                <div
                  key={policy.label}
                  className="rounded-2xl border border-white/[0.06] bg-[#181820]/70 p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#fd8019]">
                    {policy.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#dfd8cd]">{policy.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
