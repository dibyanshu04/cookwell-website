import { useEffect, useState } from 'react';
import { Camera, Expand, Sparkles, UtensilsCrossed, X } from 'lucide-react';
import { AMBIENCE_GALLERY, KITCHEN_GALLERY, type GalleryPhoto } from '../data/hotelData';

type GalleryTab = 'ambience' | 'kitchen';

export function GallerySection() {
  const [activeTab, setActiveTab] = useState<GalleryTab>('ambience');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const photos = activeTab === 'ambience' ? AMBIENCE_GALLERY : KITCHEN_GALLERY;

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxPhoto]);

  return (
    <section id="gallery" className="border-b border-white/[0.06] bg-[#0b0b0e] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d4a359]">
              Inside Cookwell · Real Photos
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f8f3eb] sm:text-4xl lg:text-5xl">
              Ambience &amp; Signature Kitchen Plates
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b7afa4] sm:text-base">
              Preview our Ring Road facade, indoor family dining hall, and freshly plated
              multi-cuisine dishes. Rooftop, suite, and banquet slots retain studio
              placeholders until live shoots arrive.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-full border border-white/10 bg-[#131318] p-1"
            role="tablist"
            aria-label="Photo gallery categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ambience'}
              onClick={() => setActiveTab('ambience')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === 'ambience'
                  ? 'bg-[#d4a359] text-[#0b0b0e]'
                  : 'text-[#c8c0b5] hover:text-[#f4efe6]'
              }`}
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Property &amp; Ambience ({AMBIENCE_GALLERY.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'kitchen'}
              onClick={() => setActiveTab('kitchen')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === 'kitchen'
                  ? 'bg-[#d4a359] text-[#0b0b0e]'
                  : 'text-[#c8c0b5] hover:text-[#f4efe6]'
              }`}
            >
              <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kitchen Plates ({KITCHEN_GALLERY.length})</span>
            </button>
          </div>
        </div>

        <div
          className={`mt-8 grid gap-4 sm:grid-cols-2 ${
            activeTab === 'ambience' ? 'lg:grid-cols-4' : 'lg:grid-cols-4'
          }`}
        >
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131318] text-left transition hover:border-[#d4a359]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a359]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#09090c]">
                <img
                  src={encodeURI(photo.src)}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-[#0b0b0e]/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0b0b0e]/75 text-[#f4efe6] opacity-85 transition group-hover:border-[#d4a359] group-hover:text-[#d4a359]">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#d4a359]">
                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>{photo.category === 'ambience' ? 'Cookwell Venue' : 'Freshly Plated'}</span>
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[#f8f3eb]">
                    {photo.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#c2b9ad]">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#d4a359]/35 bg-[#121217] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0b0b0e]/85 text-[#f4efe6] hover:border-[#d4a359] hover:text-[#d4a359]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={encodeURI(lightboxPhoto.src)}
              alt={lightboxPhoto.title}
              className="max-h-[75vh] w-full bg-[#09090c] object-contain"
            />
            <div className="border-t border-white/[0.08] p-5">
              <h3 className="font-display text-2xl font-semibold text-[#f8f3eb]">
                {lightboxPhoto.title}
              </h3>
              <p className="mt-1 text-sm text-[#c2b9ad]">{lightboxPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
