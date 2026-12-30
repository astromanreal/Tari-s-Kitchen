import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { getWhatsAppUrl, PageId, RESTAURANT } from '../data/restaurantData';
import { SatelliteMap } from './SatelliteMap';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery & Owner' },
  { id: 'about', label: 'About & Reviews' },
  { id: 'contact', label: 'Contact & Location' },
];

export function Footer({ activePage, onNavigate }: FooterProps) {
  const showFullStripMap = activePage !== 'contact';

  return (
    <footer className="border-t border-sand dark:border-espresso-border bg-parchment/60 dark:bg-espresso-surface/70">
      {/* Satellite View Location Strip embedded on every page (Contact already has full-width map above) */}
      {showFullStripMap ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 border-b border-sand dark:border-espresso-border">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
                Find Us in Goa
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal dark:text-cream leading-tight">
                Visit {RESTAURANT.name}
              </h2>
              <div className="space-y-2.5 text-sm text-charcoal-muted dark:text-sand-muted">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-terracotta dark:text-gold-light" />
                  <span>
                    {RESTAURANT.addressLine1}
                    <br />
                    {RESTAURANT.addressLine2}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 shrink-0 mt-0.5 text-terracotta dark:text-gold-light" />
                  <span>{RESTAURANT.hoursSummary}</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={RESTAURANT.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {RESTAURANT.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso text-charcoal dark:text-cream hover:border-terracotta dark:hover:border-gold-light text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-terracotta dark:text-gold-light" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SatelliteMap heightClass="h-64 sm:h-72" />
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 border-b border-sand dark:border-espresso-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-charcoal-muted dark:text-sand-muted">
            <MapPin className="w-4 h-4 text-terracotta dark:text-gold-light shrink-0" />
            <span>
              Exact Satellite Pin:{' '}
              <span className="tabular-nums font-semibold text-charcoal dark:text-cream">
                {RESTAURANT.coordinates.label}
              </span>
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={RESTAURANT.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta dark:text-gold-light hover:underline"
            >
              <span>Open Google Maps Directions</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* Lower Footer Links & Placeholders */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-2">
            <p className="font-display text-xl font-semibold text-charcoal dark:text-cream">
              {RESTAURANT.name}
            </p>
            <p className="text-sm text-charcoal-muted dark:text-sand-muted leading-relaxed">
              {RESTAURANT.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-charcoal dark:text-cream mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className={`hover:text-terracotta dark:hover:text-gold-light transition-colors cursor-pointer ${
                      activePage === link.id
                        ? 'text-terracotta dark:text-gold-light font-medium'
                        : 'text-charcoal-muted dark:text-sand-muted'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-charcoal dark:text-cream mb-3">
              Reach the Kitchen
            </h3>
            <ul className="space-y-2 text-sm text-charcoal-muted dark:text-sand-muted">
              <li>
                <a
                  href={RESTAURANT.phoneHref}
                  className="hover:text-terracotta dark:hover:text-gold-light transition-colors tabular-nums"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta dark:hover:text-gold-light transition-colors"
                >
                  WhatsApp Chat
                </a>
              </li>
              <li>{RESTAURANT.emailDisplay}</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-charcoal dark:text-cream mb-3">
              Guest Notes
            </h3>
            <p className="text-sm text-charcoal-muted dark:text-sand-muted leading-relaxed">
              Rated {RESTAURANT.googleRating} ({RESTAURANT.googleReviewCount}). Address, phone,
              hours, owner bio, and ₹ menu prices are placeholders ready for your update.
            </p>
            <a
              href={RESTAURANT.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-terracotta dark:text-gold-light hover:underline"
            >
              <span>Write a Google Review</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-sand dark:border-espresso-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-charcoal-muted dark:text-sand-muted">
          <p>© {new Date().getFullYear()} {RESTAURANT.name}, Goa. All rights reserved.</p>
          <p className="tabular-nums">Coordinates: {RESTAURANT.coordinates.label}</p>
        </div>
      </div>
    </footer>
  );
}
