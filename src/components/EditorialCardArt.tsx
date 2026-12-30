import {
  ChefHat,
  Coffee,
  Fish,
  Flame,
  Lamp,
  Landmark,
  Soup,
  Sparkles,
} from 'lucide-react';
import type { ArtMotif } from '../data/restaurantData';

interface EditorialCardArtProps {
  motif: ArtMotif;
  label: string;
  sublabel?: string;
  compact?: boolean;
}

const MOTIF_ICONS: Record<ArtMotif, typeof Soup> = {
  pot: Soup,
  fish: Fish,
  flame: Flame,
  bowl: ChefHat,
  spice: Sparkles,
  cup: Coffee,
  arch: Landmark,
  lantern: Lamp,
};

export function EditorialCardArt({ motif, label, sublabel, compact = false }: EditorialCardArtProps) {
  const Icon = MOTIF_ICONS[motif] ?? Soup;

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center text-center coastal-pattern bg-gradient-to-br from-parchment via-[#F7EFE4] to-[#EDE1D0] dark:from-espresso-elevated dark:via-[#261F1B] dark:to-[#1D1815] overflow-hidden ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      <div
        className="w-12 h-12 rounded-full border border-terracotta/25 dark:border-gold-light/25 bg-cream/80 dark:bg-espresso-surface/80 flex items-center justify-center text-terracotta dark:text-gold-light mb-3"
        aria-hidden="true"
      >
        <Icon className="w-5 h-5" strokeWidth={1.6} />
      </div>
      <p className="font-display text-base font-medium text-charcoal dark:text-cream leading-snug max-w-[16rem]">
        {label}
      </p>
      {sublabel && (
        <p className="mt-1 text-xs text-charcoal-muted dark:text-sand-muted max-w-[16rem]">
          {sublabel}
        </p>
      )}
    </div>
  );
}
