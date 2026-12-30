import { ArrowRight, ExternalLink, MessageCircle, Phone, Star } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import {
  getWhatsAppUrl,
  IMAGES,
  PageId,
  RESTAURANT,
  SAMPLE_REVIEWS,
  STORY_PILLARS,
} from '../data/restaurantData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      {/* Restaurant Story Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
            About {RESTAURANT.name}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-charcoal dark:text-cream leading-tight">
            Homestyle Goan warmth served every day
          </h1>
          <div className="space-y-4 text-sm sm:text-base text-charcoal-muted dark:text-sand-muted leading-relaxed">
            <p>
              Tucked in Goa at{' '}
              <span className="tabular-nums font-medium text-charcoal dark:text-cream">
                {RESTAURANT.coordinates.label}
              </span>
              , {RESTAURANT.name} is designed around a timeless coastal idea: good food tastes
              better when the kitchen takes its time and guests feel right at home.
            </p>
            <p>
              From traditional Goan fish curry and crisp rava-fried kingfish to smoky tandoor
              breads, hearty biryanis, and chilled sol kadhi, every dish is cooked fresh to order
              using familiar family recipes and whole ground spices.
            </p>
            <p className="text-xs text-charcoal-muted/90 dark:text-sand-muted/85">
              Update this section with your founding story, family roots, seating capacity, and
              specialties in the centralized restaurant data file.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Browse Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={RESTAURANT.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso-surface text-charcoal dark:text-cream hover:border-terracotta dark:hover:border-gold-light text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-terracotta dark:text-gold-light" />
              <span>Call Us</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-sand dark:border-espresso-border aspect-[4/3] bg-parchment dark:bg-espresso-surface">
            <SafeImage
              src={IMAGES.diningInterior}
              alt="Warm sunlit terracotta and teak dining room inside Tari's Kitchen Goa"
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Kitchen Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-sand dark:border-espresso-border py-12">
        {STORY_PILLARS.map((pillar, index) => (
          <div key={pillar.title} className="space-y-3">
            <span className="text-xs font-semibold tabular-nums text-terracotta dark:text-gold-light">
              0{index + 1}
            </span>
            <h2 className="font-display text-2xl font-semibold text-charcoal dark:text-cream">
              {pillar.title}
            </h2>
            <p className="text-sm text-charcoal-muted dark:text-sand-muted leading-relaxed">
              {pillar.description}
            </p>
          </div>
        ))}
      </section>

      {/* Reviews & Google Maps Review CTA */}
      <section className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
              Reviews &amp; Ratings
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal dark:text-cream">
              Words from our dining room
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-sm text-charcoal-muted dark:text-sand-muted">
              <span className="inline-flex items-center gap-1.5 font-semibold text-charcoal dark:text-cream tabular-nums">
                <Star className="w-4 h-4 fill-gold text-gold dark:fill-gold-light dark:text-gold-light" />
                {RESTAURANT.googleRating} / 5.0
              </span>
              <span aria-hidden="true">·</span>
              <span>{RESTAURANT.googleReviewCount}</span>
              <span aria-hidden="true">·</span>
              <span>Editable placeholders</span>
            </div>
          </div>

          <a
            href={RESTAURANT.writeReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Write a Review on Google Maps</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-6 sm:p-7 rounded-xl border border-sand dark:border-espresso-border bg-white/80 dark:bg-espresso-surface space-y-5"
            >
              <div className="space-y-3">
                <div
                  className="flex items-center gap-1 text-gold dark:text-gold-light"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-charcoal dark:text-cream leading-relaxed">
                  “{review.quote}”
                </p>
              </div>
              <div className="pt-4 border-t border-sand/80 dark:border-espresso-border/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div>
                  <p className="text-sm font-semibold text-charcoal dark:text-cream">
                    {review.author}
                  </p>
                  <p className="text-xs text-charcoal-muted dark:text-sand-muted">
                    {review.origin} · {review.visitType}
                  </p>
                </div>
                <span className="text-xs text-charcoal-muted dark:text-sand-muted">
                  {review.dateLabel}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Quiet feedback strip */}
        <div className="rounded-xl border border-sand dark:border-espresso-border bg-parchment/60 dark:bg-espresso-surface p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1 max-w-xl">
            <h3 className="font-display text-xl font-semibold text-charcoal dark:text-cream">
              Visited us recently?
            </h3>
            <p className="text-sm text-charcoal-muted dark:text-sand-muted">
              Share your experience on Google Maps or send direct feedback to our kitchen team on
              WhatsApp—every note helps us cook better.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={getWhatsAppUrl("Hello Tari's Kitchen, I would like to share feedback about my recent visit.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso text-charcoal dark:text-cream hover:border-terracotta dark:hover:border-gold-light text-sm font-medium transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-terracotta dark:text-gold-light" />
              <span>Send Feedback</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-charcoal dark:bg-cream text-cream dark:text-charcoal text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <span>Book a Table</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
