import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PageId, RESTAURANT } from '../data/restaurantData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate, isDark, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sand dark:border-espresso-border bg-cream/95 dark:bg-espresso/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-charcoal dark:text-cream hover:text-terracotta dark:hover:text-gold-light transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {RESTAURANT.name}
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-terracotta dark:text-gold-light'
                    : 'text-charcoal-muted dark:text-sand-muted hover:text-charcoal dark:hover:text-cream'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-terracotta dark:bg-gold-light transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Prominent Dark/Light Mode Toggle + Mobile Drawer Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-sand dark:border-espresso-border bg-parchment/80 dark:bg-espresso-surface text-charcoal dark:text-cream hover:border-terracotta dark:hover:border-gold-light transition-colors text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-gold-light" strokeWidth={1.85} />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-terracotta" strokeWidth={1.85} />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-sand dark:border-espresso-border bg-parchment/80 dark:bg-espresso-surface text-charcoal dark:text-cream cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-sand dark:border-espresso-border bg-cream dark:bg-espresso px-4 py-3"
        >
          <div className="flex flex-col divide-y divide-sand/70 dark:divide-espresso-border/70">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3 text-left text-base font-medium flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'text-terracotta dark:text-gold-light'
                      : 'text-charcoal dark:text-cream'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-semibold text-terracotta dark:text-gold-light">
                      Current
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
