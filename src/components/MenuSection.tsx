import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, Sparkles, Utensils, X } from 'lucide-react';
import { SITE_META } from '../data/hotelData';
import {
  MENU_CATEGORIES,
  TOTAL_MENU_ITEMS,
  type DietaryType,
  type MenuItem,
} from '../data/menuData';
import type { BookingTab } from './BookingModal';

interface MenuSectionProps {
  onOpenBooking: (tab?: BookingTab) => void;
}

type FilterMode = 'all' | 'veg' | 'non-veg' | 'egg' | 'beverage' | 'signature';

const FILTER_OPTIONS: Array<{ id: FilterMode; label: string }> = [
  { id: 'all', label: 'All Dishes' },
  { id: 'signature', label: 'Chef Specials' },
  { id: 'veg', label: 'Pure Veg' },
  { id: 'non-veg', label: 'Non-Veg' },
  { id: 'egg', label: 'Egg' },
  { id: 'beverage', label: 'Drinks & Shakes' },
];

const FEATURED_VISUAL_CARDS = [
  {
    categoryId: 'specials-sizzlers',
    title: 'Sizzlers & Lounge Grills',
    caption: 'Cottage Cheese Sizzler, Grilled Fish & Prawns',
    image: '/images/menu/specials-sizzlers.webp',
    alt: 'Sizzling grilled platter with sautéed vegetables and house sauce',
  },
  {
    categoryId: 'non-veg-starters',
    title: 'Glazed Wings & Tandoori',
    caption: 'Drums of Heaven, Chicken Tandoori & Tikka',
    image: '/images/menu/non-veg-starters.webp',
    alt: 'Glazed Indo-Chinese chicken wings starter',
  },
  {
    categoryId: 'biryani-rice-noodles',
    title: 'Handi Dum Biryani & Wok',
    caption: 'Hyderabadi Dum Biryani & Hakka Noodles',
    image: '/images/menu/biryani-handi.webp',
    alt: 'Aromatic Dum Biryani served with mint raita',
  },
  {
    categoryId: 'veg-mains',
    title: 'Rich Paneer & Dal Makhani',
    caption: 'Paneer Lababdar, Shahi Paneer & Curries',
    image: '/images/menu/veg-mains.webp',
    alt: 'Creamy paneer curry garnished with fresh green chillies',
  },
];

function DietaryBadge({ type }: { type: DietaryType }) {
  if (type === 'veg') {
    return (
      <span
        title="Vegetarian"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-emerald-500/80"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
      </span>
    );
  }
  if (type === 'non-veg') {
    return (
      <span
        title="Non-Vegetarian"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-rose-500/80"
      >
        <span className="h-2 w-2 rounded-full bg-rose-400" />
      </span>
    );
  }
  if (type === 'egg') {
    return (
      <span
        title="Contains Egg"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-amber-400/80"
      >
        <span className="h-2 w-2 rounded-full bg-amber-300" />
      </span>
    );
  }
  if (type === 'both') {
    return (
      <span
        title="Available in Veg & Non-Veg"
        className="inline-flex shrink-0 items-center gap-1"
      >
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] border border-emerald-500/80">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] border border-rose-500/80">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
        </span>
      </span>
    );
  }
  return (
    <span
      title="Beverage"
      className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-sky-400/70"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
    </span>
  );
}

function matchesFilter(item: MenuItem, filter: FilterMode): boolean {
  if (filter === 'all') return true;
  if (filter === 'signature') return Boolean(item.isSignature);
  if (filter === 'veg') return item.dietary === 'veg' || item.dietary === 'both';
  if (filter === 'non-veg') return item.dietary === 'non-veg' || item.dietary === 'both';
  if (filter === 'egg') return item.dietary === 'egg' || item.dietary === 'both';
  if (filter === 'beverage') return item.dietary === 'beverage';
  return true;
}

export function MenuSection({ onOpenBooking }: MenuSectionProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(MENU_CATEGORIES[0].id);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [query, setQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  const toggleCategoryExpand = (categoryId: string) => {
    setExpandedCategories((prev) => ({ ...prev, [categoryId]: !prev[categoryId] }));
  };

  const trimmedQuery = query.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  const displayedCategories = useMemo(() => {
    const source =
      isSearching || showAllCategories
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((cat) => cat.id === activeCategoryId);

    return source
      .map((cat) => {
        const items = cat.items.filter((item) => {
          if (!matchesFilter(item, filterMode)) return false;
          if (!isSearching) return true;
          return (
            item.name.toLowerCase().includes(trimmedQuery) ||
            (item.subGroup && item.subGroup.toLowerCase().includes(trimmedQuery)) ||
            (item.note && item.note.toLowerCase().includes(trimmedQuery)) ||
            cat.title.toLowerCase().includes(trimmedQuery)
          );
        });
        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeCategoryId, filterMode, isSearching, showAllCategories, trimmedQuery]);

  const totalMatches = useMemo(
    () => displayedCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [displayedCategories]
  );

  const handleSelectVisualCategory = (categoryId: string) => {
    setQuery('');
    setShowAllCategories(false);
    setActiveCategoryId(categoryId);
    const el = document.getElementById('menu-explorer');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="menu" className="border-b border-white/[0.08] bg-[#141116] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#fd8019]">
              Complete Kitchen &amp; Lounge Menu · {TOTAL_MENU_ITEMS} Dishes
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f8f3eb] sm:text-4xl lg:text-5xl">
              From Morning Parathas to Midnight Sizzlers
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b7afa4] sm:text-base">
              Approximate dining cost{' '}
              <span className="font-semibold text-[#f6f1ea]">{SITE_META.diningCostForTwo}</span>.
              Available for indoor family dining, takeaway, direct delivery, and Zomato
              online delivery (8:00 AM – 10:30 PM). Rooftop Lounge &amp; Bar coming soon.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.zomato.com/ranchi/cookwell-restaurant-6-ratu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1d191e] px-4 py-2.5 text-xs font-semibold text-[#f6f1ea] transition hover:border-[#fd8019]/60 hover:text-[#fd8019]"
            >
              <span>Order on Zomato</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onOpenBooking('table')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#fd8019] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#141116] transition hover:bg-[#ff9a42]"
            >
              <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reserve Table / Order Direct</span>
            </button>
          </div>
        </div>

        {/* Visual Featured Signatures Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {FEATURED_VISUAL_CARDS.map((card) => {
            const isCurrent = activeCategoryId === card.categoryId && !showAllCategories;
            return (
              <button
                key={card.categoryId}
                type="button"
                onClick={() => handleSelectVisualCategory(card.categoryId)}
                className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition duration-300 sm:rounded-3xl ${
                  isCurrent
                    ? 'border-[#fd8019] bg-[#211c23] shadow-lg shadow-[#fd8019]/10'
                    : 'border-white/[0.09] bg-[#1d191e] hover:border-[#fd8019]/55'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141116]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1d191e] via-[#1d191e]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#141116]/75 text-[#ffb978] backdrop-blur-sm transition group-hover:bg-[#fd8019] group-hover:text-[#141116] sm:right-3 sm:top-3 sm:h-8 sm:w-8">
                    <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-3 pt-1.5 sm:p-4 sm:pt-2">
                  <h3 className="font-display text-base font-semibold leading-snug text-[#f8f3eb] sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#b7afa4] sm:text-xs">
                    {card.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Search & Dietary Controls */}
        <div
          id="menu-explorer"
          className="mt-8 scroll-mt-24 rounded-3xl border border-white/[0.08] bg-[#19151b] p-4 sm:p-5"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#aba2a8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 269 dishes: Sizzler, Dehati, Biryani, Momo, Naan..."
                aria-label="Search full menu"
                className="w-full rounded-full border border-white/10 bg-[#141116] py-2.5 pl-10 pr-10 text-base text-[#f6f1ea] placeholder:text-[#7f786e] focus:border-[#fd8019] focus:outline-none sm:text-sm"
              />
              {isSearching && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#aba2a8] hover:text-[#f6f1ea]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTER_OPTIONS.map((option) => {
                const active = filterMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFilterMode(option.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-[#fd8019] font-semibold text-[#141116]'
                        : 'border border-white/10 bg-white/[0.03] text-[#cfc7bc] hover:border-[#fd8019]/45 hover:text-[#f6f1ea]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setShowAllCategories((prev) => !prev)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  showAllCategories && !isSearching
                    ? 'border border-[#fd8019] bg-[#fd8019]/15 text-[#ff9a42]'
                    : 'border border-white/10 bg-transparent text-[#aba2a8] hover:border-white/25 hover:text-[#f6f1ea]'
                }`}
              >
                {showAllCategories ? 'Single Category View' : 'View All 13 Categories'}
              </button>
            </div>
          </div>

          {/* Category Rail */}
          {!isSearching && !showAllCategories && (
            <div
              className="no-scrollbar mt-4 flex gap-2 overflow-x-auto border-t border-white/[0.06] pt-4"
              role="tablist"
              aria-label="Menu categories"
            >
              {MENU_CATEGORIES.map((category) => {
                const active = category.id === activeCategoryId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategoryId(category.id)}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
                      active
                        ? 'border border-[#fd8019] bg-[#fd8019]/15 text-[#ffb978]'
                        : 'border border-white/[0.07] bg-[#141116]/70 text-[#b7afa4] hover:border-white/20 hover:text-[#f6f1ea]'
                    }`}
                  >
                    <span>{category.shortTitle}</span>
                    <span className="rounded-full bg-white/[0.07] px-1.5 py-0.5 text-[10px] text-[#c8c0b5]">
                      {category.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Menu Category Output — Editorial Split Cards with Larger Visual Display */}
        <div className="mt-8 space-y-8">
          {displayedCategories.length === 0 ? (
            <div className="rounded-3xl border border-white/[0.08] bg-[#19151b] p-10 text-center">
              <p className="font-display text-2xl text-[#f6f1ea]">No matching dishes found</p>
              <p className="mt-2 text-sm text-[#aba2a8]">
                Try clearing your dietary filter or searching a broader term like
                &ldquo;Paneer&rdquo;, &ldquo;Chicken&rdquo;, or &ldquo;Biryani&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilterMode('all');
                }}
                className="mt-5 cursor-pointer rounded-full border border-[#fd8019]/50 px-5 py-2 text-xs font-semibold text-[#ff9a42] hover:bg-[#fd8019] hover:text-[#141116]"
              >
                Reset Menu Filters
              </button>
            </div>
          ) : (
            displayedCategories.map((category) => {
              const signatures = category.items.filter((i) => i.isSignature).slice(0, 3);
              return (
                <article
                  key={category.id}
                  className="overflow-hidden rounded-3xl border border-white/[0.09] bg-[#19151b] shadow-xl shadow-black/25"
                >
                  <div className="grid items-start lg:grid-cols-12">
                    {/* Large Visual Showcase Side */}
                    <div className="relative flex flex-col justify-end overflow-hidden bg-[#141116] lg:sticky lg:top-24 lg:col-span-5">
                      <div className="relative aspect-[16/10] w-full sm:aspect-[4/3]">
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          width={960}
                          height={720}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#141116] via-[#141116]/40 to-transparent lg:via-[#141116]/60 lg:to-[#141116]/15"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="relative z-10 border-b border-white/[0.06] bg-[#141116] p-5 sm:p-7 lg:absolute lg:inset-x-0 lg:bottom-0 lg:border-b-0 lg:bg-transparent">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-[#fd8019]/50 bg-[#141116]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#ffb978] backdrop-blur-sm">
                            {category.items.length}{' '}
                            {category.items.length === 1 ? 'Dish' : 'Dishes'}
                          </span>
                          {category.badge && (
                            <span className="rounded-full bg-[#fd8019] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#141116]">
                              {category.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#f8f3eb] sm:text-4xl">
                          {category.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#d6cdc6] sm:text-sm">
                          {category.subtitle}
                        </p>

                        {signatures.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {signatures.map((sig) => (
                              <span
                                key={sig.id}
                                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#141116]/75 px-2.5 py-1 text-[11px] font-medium text-[#f6f1ea] backdrop-blur-sm"
                              >
                                <Sparkles className="h-3 w-3 text-[#fd8019]" aria-hidden="true" />
                                <span>{sig.name}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Structured Dish Grid Side */}
                    <div className="p-5 sm:p-7 lg:col-span-7">
                      <ul className="grid gap-3 sm:grid-cols-2">
                        {(isSearching || expandedCategories[category.id]
                          ? category.items
                          : category.items.slice(0, 12)
                        ).map((item) => (
                          <li
                            key={item.id}
                            className={`flex items-start justify-between gap-3 rounded-2xl border px-4 py-3.5 transition ${
                              item.isSignature
                                ? 'border-[#fd8019]/30 bg-[#221c24] hover:border-[#fd8019]/65'
                                : 'border-white/[0.06] bg-[#141116]/75 hover:border-[#fd8019]/40'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className="mt-1">
                                <DietaryBadge type={item.dietary} />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="text-sm font-medium text-[#f6f1ea]">
                                    {item.name}
                                  </span>
                                  {item.isSignature && (
                                    <span
                                      title="House Recommendation"
                                      className="inline-flex items-center gap-0.5 rounded-full bg-[#fd8019]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#ff9a42]"
                                    >
                                      <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                                      <span>Popular</span>
                                    </span>
                                  )}
                                </div>
                                {(item.subGroup || item.note) && (
                                  <p className="mt-0.5 text-[11px] text-[#a59b9f]">
                                    {[item.subGroup, item.note].filter(Boolean).join(' · ')}
                                  </p>
                                )}
                              </div>
                            </div>
                            {typeof item.price === 'number' && (
                              <span className="shrink-0 text-sm font-semibold text-[#fd8019]">
                                ₹{item.price}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                      {!isSearching && category.items.length > 12 && (
                        <div className="mt-5 flex justify-center border-t border-white/[0.06] pt-4">
                          <button
                            type="button"
                            onClick={() => toggleCategoryExpand(category.id)}
                            className="cursor-pointer rounded-full border border-[#fd8019]/45 bg-[#fd8019]/10 px-5 py-2 text-xs font-semibold text-[#ffb978] transition hover:bg-[#fd8019] hover:text-[#141116]"
                          >
                            {expandedCategories[category.id]
                              ? 'Show fewer dishes'
                              : `Show all ${category.items.length} dishes in ${category.shortTitle}`}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {(isSearching || showAllCategories) && displayedCategories.length > 0 && (
          <p className="mt-6 text-center text-xs text-[#aba2a8]">
            Showing {totalMatches} of {TOTAL_MENU_ITEMS} menu items · Menu pricing at venue &amp;
            Zomato ({SITE_META.diningCostForTwo})
          </p>
        )}
      </div>
    </section>
  );
}
