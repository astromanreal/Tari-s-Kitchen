import { useMemo, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { EditorialCardArt } from '../components/EditorialCardArt';
import { SafeImage } from '../components/SafeImage';
import {
  getWhatsAppUrl,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  RESTAURANT,
} from '../data/restaurantData';

type DietaryFilter = 'All' | 'Veg' | 'Non-Veg' | 'Seafood';

export function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const dietaryMatch = dietaryFilter === 'All' || item.dietary === dietaryFilter;
      return categoryMatch && dietaryMatch;
    });
  }, [selectedCategory, dietaryFilter]);

  const categories: ('All' | MenuCategory)[] = ['All', ...MENU_CATEGORIES];
  const dietaryOptions: DietaryFilter[] = ['All', 'Veg', 'Non-Veg', 'Seafood'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Page Heading */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-sand dark:border-espresso-border">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
            Our Kitchen Menu
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-charcoal dark:text-cream leading-tight">
            Goan classics, seafood &amp; clay-oven breads
          </h1>
          <p className="text-sm sm:text-base text-charcoal-muted dark:text-sand-muted leading-relaxed">
            Browse starters, Goan and Indian mains, fresh coastal seafood, tandoor breads, rice
            and biryanis, snacks, and beverages. All prices marked with * are editable placeholders
            in Indian Rupees (₹).
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={RESTAURANT.phoneHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso-surface text-charcoal dark:text-cream hover:border-terracotta dark:hover:border-gold-light text-sm font-medium transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-terracotta dark:text-gold-light" />
            <span>Call to Order</span>
          </a>
          <a
            href={getWhatsAppUrl("Hello Tari's Kitchen, I would like to place a takeaway order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-medium transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </header>

      {/* Filter Controls */}
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-terracotta border-terracotta text-cream'
                    : 'bg-parchment/70 dark:bg-espresso-surface border-sand dark:border-espresso-border text-charcoal-muted dark:text-sand-muted hover:text-charcoal dark:hover:text-cream hover:border-terracotta/50 dark:hover:border-gold-light/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 p-1 rounded-lg bg-parchment dark:bg-espresso-surface border border-sand dark:border-espresso-border">
            {dietaryOptions.map((option) => {
              const active = dietaryFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setDietaryFilter(option)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-cream dark:bg-espresso-elevated text-charcoal dark:text-cream shadow-xs'
                      : 'text-charcoal-muted dark:text-sand-muted hover:text-charcoal dark:hover:text-cream'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm text-charcoal-muted dark:text-sand-muted tabular-nums">
            Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
          </p>
        </div>
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-sand dark:border-espresso-border bg-parchment/50 dark:bg-espresso-surface p-10 text-center space-y-3">
          <p className="font-display text-xl text-charcoal dark:text-cream">
            No dishes match this combination.
          </p>
          <p className="text-sm text-charcoal-muted dark:text-sand-muted">
            Try switching the category or dietary filter back to All.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setDietaryFilter('All');
            }}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-terracotta text-cream text-sm font-medium hover:bg-terracotta-hover transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-xl border border-sand dark:border-espresso-border bg-white/80 dark:bg-espresso-surface transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-parchment dark:bg-espresso-elevated">
                {item.image ? (
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                ) : (
                  <EditorialCardArt
                    motif={item.motif}
                    label={item.name}
                    sublabel={item.category}
                    compact
                  />
                )}
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-charcoal-muted dark:text-sand-muted">
                  <span>{item.dietary}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                  {item.note && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-terracotta dark:text-gold-light font-medium">
                        {item.note}
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-charcoal dark:text-cream">
                    {item.name}
                  </h2>
                  <span className="text-base font-semibold tabular-nums text-terracotta dark:text-gold-light whitespace-nowrap shrink-0">
                    {item.price}
                  </span>
                </div>

                <p className="mt-2 text-sm text-charcoal-muted dark:text-sand-muted leading-relaxed flex-1">
                  {item.description}
                </p>

                <div className="mt-4 pt-3 border-t border-sand/70 dark:border-espresso-border/70 flex items-center justify-between gap-2">
                  <a
                    href={getWhatsAppUrl(`Hello Tari's Kitchen, I would like to ask about / order: ${item.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta dark:text-gold-light hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Ask via WhatsApp</span>
                  </a>
                  <span className="text-xs text-charcoal-muted dark:text-sand-muted">
                    Editable price
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pricing Placeholder Notice */}
      <p className="text-xs sm:text-sm text-charcoal-muted dark:text-sand-muted leading-relaxed border-t border-sand dark:border-espresso-border pt-6">
        * All dish prices above are sample placeholders in ₹ (INR). Please update them along with
        any seasonal catch rates in your restaurant configuration before publishing. Inform our staff
        of any dietary requirements or spice preferences when ordering.
      </p>
    </div>
  );
}
