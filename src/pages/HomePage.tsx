import { ArrowRight, MessageCircle, Phone, Star } from 'lucide-react';
import { EditorialCardArt } from '../components/EditorialCardArt';
import { SafeImage } from '../components/SafeImage';
import {
  getWhatsAppUrl,
  HIGHLIGHTS,
  IMAGES,
  MENU_ITEMS,
  PageId,
  RESTAURANT,
  SAMPLE_REVIEWS,
} from '../data/restaurantData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredDishes = MENU_ITEMS.filter((item) => item.featured).slice(0, 6);
  const previewReviews = SAMPLE_REVIEWS.slice(0, 3);

  return (
    <div className="space-y-20 sm:space-y-24 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-espresso text-cream">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroFeast}
            alt="Goan homestyle seafood curry, rava fried kingfish, rice, and warm poi bread on a coastal veranda table at Tari's Kitchen"
            className="w-full h-full object-cover object-center"
            containerClassName="w-full h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/30"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm font-medium text-gold-light">
              Homestyle Goan &amp; Coastal Kitchen · Goa
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-cream">
              Warm Goan plates, fresh from the morning catch.
            </h1>
            <p className="text-base sm:text-lg text-cream/90 leading-relaxed max-w-xl">
              {RESTAURANT.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cream/15 hover:bg-cream/25 border border-cream/35 text-cream text-sm font-semibold backdrop-blur-xs transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Reserve a Table</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-sm text-cream/90">
              <a
                href={RESTAURANT.phoneHref}
                className="inline-flex items-center gap-2 hover:text-gold-light transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-gold-light" />
                <span>{RESTAURANT.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-cream/40">
                ·
              </span>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-gold-light transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-light" />
                <span>WhatsApp Order or Inquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-sand dark:border-espresso-border divide-y sm:divide-y-0 sm:gap-x-8 py-8 gap-y-6">
          {HIGHLIGHTS.map((item) => (
            <div key={item.index} className="pt-5 sm:pt-0 first:pt-0 space-y-2">
              <span className="text-xs font-semibold tabular-nums text-terracotta dark:text-gold-light">
                {item.index}
              </span>
              <h2 className="font-display text-lg font-semibold text-charcoal dark:text-cream">
                {item.title}
              </h2>
              <p className="text-sm text-charcoal-muted dark:text-sand-muted leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
              From the Kitchen
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal dark:text-cream">
              House favourites
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted dark:text-sand-muted">
              A selection of our most requested coastal curries, tandoor plates, and biryanis.
              Prices marked with * are editable placeholders in ₹.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta dark:text-gold-light hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredDishes.map((dish) => (
            <article
              key={dish.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-sand dark:border-espresso-border bg-white/80 dark:bg-espresso-surface transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-parchment dark:bg-espresso-elevated">
                {dish.image ? (
                  <SafeImage
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    containerClassName="w-full h-full"
                  />
                ) : (
                  <EditorialCardArt
                    motif={dish.motif}
                    label={dish.name}
                    sublabel={dish.category}
                  />
                )}
              </div>

              <div className="flex flex-col flex-1 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs text-charcoal-muted dark:text-sand-muted">
                  <span>{dish.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dish.dietary}</span>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-charcoal dark:text-cream">
                    {dish.name}
                  </h3>
                  <span className="text-base font-semibold tabular-nums text-terracotta dark:text-gold-light whitespace-nowrap shrink-0">
                    {dish.price}
                  </span>
                </div>

                <p className="mt-2 text-sm text-charcoal-muted dark:text-sand-muted leading-relaxed flex-1">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Owner Welcome Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden rounded-2xl border border-sand dark:border-espresso-border bg-parchment/60 dark:bg-espresso-surface">
          <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[440px]">
            <SafeImage
              src={IMAGES.ownerPortrait}
              alt="Owner portrait placeholder in the sunlit kitchen at Tari's Kitchen Goa"
              className="w-full h-full object-cover object-top"
              containerClassName="w-full h-full min-h-[320px]"
            />
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-14 flex flex-col justify-center space-y-6">
            <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
              A Note from the Kitchen
            </p>
            <blockquote className="font-display text-2xl sm:text-3xl font-medium leading-snug text-charcoal dark:text-cream">
              “{RESTAURANT.owner.welcomeQuote}”
            </blockquote>
            <div className="space-y-1">
              <p className="text-base font-semibold text-charcoal dark:text-cream">
                {RESTAURANT.owner.name}
              </p>
              <p className="text-sm text-charcoal-muted dark:text-sand-muted">
                {RESTAURANT.owner.title} · {RESTAURANT.name}
              </p>
              <p className="text-xs text-charcoal-muted/90 dark:text-sand-muted/85 pt-1">
                {RESTAURANT.owner.photoNote}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Read Owner Story &amp; Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={getWhatsAppUrl("Hello, I'd like to speak with the kitchen team at Tari's Kitchen.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso text-charcoal dark:text-cream hover:border-terracotta dark:hover:border-gold-light text-sm font-medium transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-terracotta dark:text-gold-light" />
                <span>Say Hello on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
              Guest Impressions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal dark:text-cream">
              Rated {RESTAURANT.googleRating} on Google
            </h2>
            <p className="text-sm text-charcoal-muted dark:text-sand-muted">
              {RESTAURANT.googleReviewCount} · Sample quotes below are editable placeholders.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta dark:text-gold-light hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>More Reviews &amp; Story</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {previewReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-6 rounded-xl border border-sand dark:border-espresso-border bg-white/80 dark:bg-espresso-surface space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-gold dark:text-gold-light" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm sm:text-[15px] text-charcoal dark:text-cream leading-relaxed">
                  “{review.quote}”
                </p>
              </div>
              <div className="pt-4 border-t border-sand/80 dark:border-espresso-border/80 space-y-0.5">
                <p className="text-sm font-semibold text-charcoal dark:text-cream">
                  {review.author}
                </p>
                <p className="text-xs text-charcoal-muted dark:text-sand-muted">
                  {review.origin} · {review.visitType}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
