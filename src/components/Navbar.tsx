import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SITE_META } from '../data/hotelData';
import type { BookingTab } from './BookingModal';

interface NavbarProps {
  onOpenBooking: (tab?: BookingTab) => void;
}

const NAV_LINKS = [
  { label: 'Pie of Sky', href: '#lounge' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Menu', href: '#menu' },
  { label: 'Stay & Suites', href: '#rooms' },
  { label: 'Banquet', href: '#banquet' },
  { label: 'Visit Us', href: '#contact' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#141116]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fd8019]"
        >
          <img
            src="/images/cookwell-logo.webp"
            alt="Cookwell Hotel HC Royal Crest Logo"
            width={520}
            height={175}
            loading="eager"
            decoding="async"
            className="h-8 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-10"
          />
          <div className="border-l border-white/10 pl-2.5 leading-tight sm:pl-3">
            <span className="block font-display text-base font-semibold tracking-wide text-[#f6f1ea] sm:text-xl">
              Hotel <span className="text-[#fd8019]">Cookwell</span>
            </span>
            <span className="block text-[9px] font-medium uppercase tracking-[0.16em] text-[#aba2a8] sm:text-[10px] sm:tracking-[0.2em]">
              Pie of Sky Lounge · Ranchi
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#dcd3cd] transition-colors hover:text-[#fd8019]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={SITE_META.phones[0].href}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#1d191e] px-3.5 py-2 text-xs font-medium text-[#efe8e1] transition hover:border-[#fd8019]/50 hover:text-[#fd8019]"
          >
            <Phone className="h-3.5 w-3.5 text-[#fd8019]" aria-hidden="true" />
            <span>{SITE_META.phones[0].display}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking('table')}
            className="cursor-pointer rounded-full bg-[#fd8019] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#141116] transition hover:bg-[#ff9a42] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6f1ea]"
          >
            Reserve / Book
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1d191e] text-[#f6f1ea] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#19151b] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#efe8e1] transition hover:bg-white/[0.05] hover:text-[#fd8019]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/[0.08] pt-4">
            <a
              href={SITE_META.phones[0].href}
              className="flex items-center justify-center gap-2 rounded-full border border-white/15 py-2.5 text-sm font-medium text-[#f6f1ea]"
            >
              <Phone className="h-4 w-4 text-[#fd8019]" aria-hidden="true" />
              Call {SITE_META.phones[0].display}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking('table');
              }}
              className="rounded-full bg-[#fd8019] py-2.5 text-sm font-semibold text-[#141116]"
            >
              Reserve Table or Room
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
