import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, Phone, X } from 'lucide-react';
import { EditorialCardArt } from '../components/EditorialCardArt';
import { SafeImage } from '../components/SafeImage';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  getWhatsAppUrl,
  IMAGES,
  RESTAURANT,
} from '../data/restaurantData';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const filterTabs: ('All' | GalleryCategory)[] = ['All', ...GALLERY_CATEGORIES];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Page Title */}
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
          Gallery &amp; Owner
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-charcoal dark:text-cream leading-tight">
          The people, tables &amp; plates behind {RESTAURANT.name}
        </h1>
        <p className="text-sm sm:text-base text-charcoal-muted dark:text-sand-muted leading-relaxed">
          Meet our founder and browse moments from our coastal dining room, fresh dishes, exterior
          slots, and gatherings. Click any card to view it larger.
        </p>
      </header>

      {/* Dedicated Owner Story Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-2xl overflow-hidden border border-sand dark:border-espresso-border bg-parchment/55 dark:bg-espresso-surface">
        <div className="lg:col-span-5 relative min-h-[360px] bg-parchment dark:bg-espresso-elevated">
          <SafeImage
            src={IMAGES.ownerPortrait}
            alt={`Portrait placeholder of ${RESTAURANT.owner.name}, ${RESTAURANT.owner.title} at ${RESTAURANT.name}`}
            className="w-full h-full object-cover object-top"
            containerClassName="w-full h-full min-h-[360px]"
          />
        </div>

        <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
              Owner Story · Editable Profile
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal dark:text-cream">
              {RESTAURANT.owner.name}
            </h2>
            <p className="text-sm text-charcoal-muted dark:text-sand-muted">
              {RESTAURANT.owner.title} · {RESTAURANT.establishedYear}
            </p>
          </div>

          <div className="space-y-4 text-sm sm:text-[15px] text-charcoal-muted dark:text-sand-muted leading-relaxed">
            {RESTAURANT.owner.storyParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <p className="text-xs text-charcoal-muted dark:text-sand-muted pt-1">
            {RESTAURANT.owner.photoNote}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={RESTAURANT.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>Call {RESTAURANT.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl("Hello, I'd like to inquire about a private dinner or event at Tari's Kitchen.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso text-charcoal dark:text-cream hover:border-terracotta dark:hover:border-gold-light text-sm font-medium transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-terracotta dark:text-gold-light" />
              <span>Inquire About Events</span>
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Photo Grid Section */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-sand dark:border-espresso-border pb-6">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal dark:text-cream">
              Photo Gallery
            </h2>
            <p className="text-sm text-charcoal-muted dark:text-sand-muted">
              Dining, dishes, exterior slots, and events — tap any frame to open the lightbox.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0"
          >
            {filterTabs.map((tab) => {
              const active = selectedCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(tab);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-terracotta border-terracotta text-cream'
                      : 'bg-parchment/70 dark:bg-espresso-surface border-sand dark:border-espresso-border text-charcoal-muted dark:text-sand-muted hover:text-charcoal dark:hover:text-cream'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left overflow-hidden rounded-xl border border-sand dark:border-espresso-border bg-white/80 dark:bg-espresso-surface transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment dark:bg-espresso-elevated">
                {item.image ? (
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    containerClassName="w-full h-full"
                  />
                ) : (
                  <EditorialCardArt
                    motif={item.motif ?? 'arch'}
                    label={item.title}
                    sublabel={`Editable ${item.category} Photo Slot`}
                  />
                )}
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 w-8 h-8 rounded-full bg-espresso/75 text-cream flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="p-4 sm:p-5 space-y-1 flex-1">
                <p className="text-xs text-terracotta dark:text-gold-light font-medium">
                  {item.category}
                </p>
                <h3 className="font-display text-lg font-semibold text-charcoal dark:text-cream">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-muted dark:text-sand-muted leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-espresso-surface border border-espresso-border text-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-espresso">
              {activeItem.image ? (
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-contain bg-espresso"
                  containerClassName="w-full h-full"
                />
              ) : (
                <EditorialCardArt
                  motif={activeItem.motif ?? 'arch'}
                  label={activeItem.title}
                  sublabel={`Editable ${activeItem.category} Photo Slot`}
                />
              )}

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-cream flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-cream flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-cream flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-medium text-gold-light">{activeItem.category}</p>
                <h3 className="font-display text-xl font-semibold text-cream">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-sand-muted">{activeItem.caption}</p>
              </div>
              <span className="text-xs text-sand-muted tabular-nums whitespace-nowrap shrink-0">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
