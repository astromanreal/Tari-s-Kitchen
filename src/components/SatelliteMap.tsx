import { ExternalLink, MapPin } from 'lucide-react';
import { RESTAURANT } from '../data/restaurantData';

interface SatelliteMapProps {
  title?: string;
  heightClass?: string;
  showBar?: boolean;
  className?: string;
}

export function SatelliteMap({
  title = "Tari's Kitchen Goa Satellite Map",
  heightClass = 'h-72 sm:h-80',
  showBar = true,
  className = '',
}: SatelliteMapProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-sand dark:border-espresso-border bg-parchment dark:bg-espresso-surface ${className}`}
    >
      <div className={`relative w-full ${heightClass} bg-espresso-surface`}>
        <iframe
          title={title}
          src={RESTAURANT.mapEmbedUrl}
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {showBar && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 py-3 sm:px-5 border-t border-sand dark:border-espresso-border bg-cream dark:bg-espresso-surface">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-charcoal-muted dark:text-sand-muted">
            <MapPin className="w-4 h-4 shrink-0 text-terracotta dark:text-gold-light" strokeWidth={1.75} />
            <span className="tabular-nums font-medium text-charcoal dark:text-cream">
              {RESTAURANT.coordinates.label}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">Satellite View (Zoom 20×)</span>
          </div>
          <a
            href={RESTAURANT.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-terracotta dark:text-gold-light hover:underline whitespace-nowrap shrink-0"
          >
            <span>Get Directions</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}
