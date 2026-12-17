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
    <section id="gallery" className="border-b border-white/[0.08] bg-[#141116] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#fd8019]">
              Inside Cookwell · Real Photos
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#f8f3eb] sm:text-4xl lg:text-5xl">
              Ambience &amp; Signature Kitchen Plates
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b7afa4] sm:text-base">
              Preview our Ring Road facade, indoor family dining hall, and freshly plated
              multi-cuisine dishes prepared daily in Simlia, Ratu.
            </p>
          </div>

          <div
            className="grid w-full grid-cols-2 rounded-full border border-white/10 bg-[#1d191e] p-1 sm:inline-flex sm:w-auto sm:self-start"
            role="tablist"
            aria-label="Photo gallery categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ambience'}
              onClick={() => setActiveTab('ambience')}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition sm:gap-2 sm:px-4 ${
                activeTab === 'ambience'
                  ? 'bg-[#fd8019] text-[#141116]'
                  : 'text-[#c8c0b5] hover:text-[#f4efe6]'
              }`}
            >
              <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Ambience ({AMBIENCE_GALLERY.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'kitchen'}
              onClick={() => setActiveTab('kitchen')}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition sm:gap-2 sm:px-4 ${
                activeTab === 'kitchen'
                  ? 'bg-[#fd8019] text-[#141116]'
                  : 'text-[#c8c0b5] hover:text-[#f4efe6]'
              }`}
            >
              <UtensilsCrossed className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Kitchen ({KITCHEN_GALLERY.length})</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1d191e] text-left transition hover:border-[#fd8019]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fd8019]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#110e13] sm:aspect-[3/4]">
                <img
                  src={encodeURI(photo.src)}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#141116] via-[#141116]/25 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#141116]/75 text-[#f4efe6] opacity-85 transition group-hover:border-[#fd8019] group-hover:text-[#fd8019] sm:right-3 sm:top-3 sm:h-8 sm:w-8">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <p className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-[#fd8019] sm:text-[10px]">
                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>{photo.category === 'ambience' ? 'Cookwell Venue' : 'Freshly Plated'}</span>
                  </p>
                  <h3 className="mt-0.5 font-display text-base font-semibold leading-snug text-[#f8f3eb] sm:mt-1 sm:text-lg">
                    {photo.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 hidden text-[11px] leading-relaxed text-[#c2b9ad] sm:mt-1 sm:block">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#fd8019]/35 bg-[#19151b] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#141116]/85 text-[#f4efe6] hover:border-[#fd8019] hover:text-[#fd8019]"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={encodeURI(lightboxPhoto.src)}
              alt={lightboxPhoto.title}
              className="max-h-[70vh] w-full bg-[#110e13] object-contain"
            />
            <div className="border-t border-white/[0.08] p-4 sm:p-5">
              <h3 className="font-display text-xl font-semibold text-[#f8f3eb] sm:text-2xl">
                {lightboxPhoto.title}
              </h3>
              <p className="mt-1 text-xs text-[#c2b9ad] sm:text-sm">{lightboxPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
