import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PageId, RESTAURANT } from './data/restaurantData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';

const THEME_STORAGE_KEY = 'taris-kitchen-theme';

const PAGE_TITLES: Record<PageId, string> = {
  home: `${RESTAURANT.name} – Homestyle Goan & Coastal Dining in Goa`,
  menu: `Menu – ${RESTAURANT.name}, Goa`,
  gallery: `Gallery & Owner – ${RESTAURANT.name}, Goa`,
  about: `About & Reviews – ${RESTAURANT.name}, Goa`,
  contact: `Contact & Location – ${RESTAURANT.name}, Goa`,
};

const VALID_PAGES: PageId[] = ['home', 'menu', 'gallery', 'about', 'contact'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => {
    if (typeof window === 'undefined') return 'home';
    return getPageFromHash();
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  // Sync theme class and persist preference in localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
  }, [isDark]);

  // Listen to browser hash changes for back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update SEO document title on navigation
  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal dark:bg-espresso dark:text-cream transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-terracotta focus:text-cream focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main id="main-content" className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'menu' && <MenuPage />}
        {activePage === 'gallery' && <GalleryPage />}
        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}
