import { Award, Building2, Calendar, UserCheck } from 'lucide-react';
import { SITE_META } from '../data/hotelData';

const MILESTONES = [
  {
    icon: Calendar,
    label: '2013 · Foundation',
    detail: 'Inaugurated by Arjun Munda on Ranchi Ring Road (NH 39), Simlia',
  },
  {
    icon: UserCheck,
    label: 'Founder & Visionary',
    detail: 'Led by Sidharth Kumar with a focus on warm Jharkhand hospitality',
  },
  {
    icon: Building2,
    label: 'Three-Floor Landmark',
    detail: 'Family dining, 1,200 sq. ft. AC banquet, boutique suites & upcoming Rooftop Lounge & Bar',
  },
  {
    icon: Award,
    label: '4.5 ★ Guest Trust',
    detail: '428+ Google reviews & 442+ Justdial ratings from Ranchi families & travelers',
  },
];

export function StorySection() {
  return (
    <section id="story" className="border-b border-white/[0.08] bg-[#18141a] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#141116]">
              <img
                src="/images/cookwell-exterior.webp"
                alt="Cookwell Hotel and Restaurant exterior on Ranchi Ring Road, Simlia"
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#141116] via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-[#fd8019]/35 bg-[#141116]/85 p-4 backdrop-blur-md">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#fd8019]">
                  Est. {SITE_META.established} · Simlia, Ratu
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[#f8f3eb]">
                  Founded by {SITE_META.founder}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#fd8019]">
              Our Story · Since {SITE_META.established}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f8f3eb] sm:text-4xl lg:text-5xl">
              From a Ring Road Kitchen to a Complete Hospitality Destination
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#cfc7bc] sm:text-base">
              <p>
                Cookwell began its journey in <strong className="text-[#f6f1ea]">2013</strong>,
                when it was formally inaugurated by{' '}
                <strong className="text-[#f6f1ea]">Arjun Munda</strong> along Ranchi Ring Road
                (NH 39) in Simlia. What started as a welcoming stop for families and highway
                travelers near MS Dhoni&apos;s Farm House quickly earned a loyal following for its
                unhurried hospitality and honest, freshly cooked food.
              </p>
              <p>
                Behind that consistency is founder{' '}
                <strong className="text-[#f6f1ea]">Sidharth Kumar</strong>, whose vision was
                simple: bring the warmth of a Jharkhand home kitchen together with the polish of
                a modern city hotel. Under his stewardship, Cookwell expanded upward across three
                floors—pairing homestyle classics like <em>Desi Chicken Dehati</em> and handi
                biryanis with boutique air-conditioned suites, an 80-guest indoor banquet hall,
                and the upcoming{' '}
                <strong className="text-[#fd8019]">Pie of Sky Rooftop Lounge &amp; Bar</strong>.
              </p>
            </div>

            <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
              {MILESTONES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-[#141116]/75 p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fd8019]/15 text-[#fd8019]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#ffb978]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#c8c0b5]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
