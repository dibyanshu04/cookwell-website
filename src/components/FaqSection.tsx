import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: "What makes Cookwell Hotel & Restaurant popular near MS Dhoni's Farm House in Ranchi?",
    a: "Located on Ranchi Ring Road (NH 39) in Simlia, Ratu, Cookwell combines a 4.5★ rated multi-cuisine family restaurant (269+ dishes), 24-hour boutique hotel rooms starting at ₹1,499/night, and a 1,200 sq. ft. AC banquet hall for up to 80 guests under one roof.",
  },
  {
    q: 'What are the room categories and nightly rates at Cookwell Hotel Ranchi?',
    a: 'We offer three air-conditioned categories: Deluxe Room from ₹1,499/night, Executive Suite from ₹1,999/night, and Family Suite from ₹2,499/night. Check-in is 12:00 PM, check-out is 11:00 AM, and we provide 24-hour front desk support, free parking, and 25+ Mbps Wi-Fi.',
  },
  {
    q: 'What are the restaurant hours and food delivery options?',
    a: 'Our indoor family restaurant is open daily from 7:00 AM to 11:00 PM (approx. ₹600–₹1,000 for two). Online delivery is available via Zomato (8:00 AM – 10:30 PM) alongside direct takeaway and no-contact delivery. Our Rooftop Lounge & Bar (Pie of Sky) is coming soon.',
  },
  {
    q: 'Can I book Cookwell for birthday parties, engagements, or corporate events in Ratu, Ranchi?',
    a: 'Yes. Our fully air-conditioned 1,200 sq. ft. indoor banquet hall accommodates up to 80 guests with customizable multi-cuisine buffet setups for birthdays, anniversaries, receptions, and corporate meetings.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-white/[0.08] bg-[#141116] py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#fd8019]">
            Quick Answers · Ranchi Hospitality
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#f8f3eb] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1d191e]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-[#f6f1ea] sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#fd8019] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-white/[0.06] px-5 pb-4 pt-3 text-xs leading-relaxed text-[#c8c0b5] sm:text-sm">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
