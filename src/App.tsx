import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CartItem, GalleryItem, Language, MenuItem, PageRoute } from './types';
import { GALLERY_ITEMS, RESTAURANT_CONFIG } from './data/restaurantConfig';
import { TRANSLATIONS } from './data/translations';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppModal } from './components/WhatsAppModal';
import { PhotoLightbox } from './components/PhotoLightbox';
import { CartDrawer } from './components/CartDrawer';
import { CartToast } from './components/CartToast';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageRoute[] = ['home', 'menu', 'about', 'gallery', 'contact'];
const STORAGE_LANG_KEY = 'yahala_language';
const STORAGE_CART_KEY = 'yahala_cart';

function parsePageFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_PAGES.includes(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return 'home';
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'fr';
  try {
    const stored = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (stored === 'fr' || stored === 'ar' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'fr';
}

function getInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        entry &&
        typeof entry.dishId === 'string' &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0
    );
  } catch {
    return [];
  }
}

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(parsePageFromHash);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [cartItems, setCartItems] = useState<CartItem[]>(getInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    items: GalleryItem[];
    index: number | null;
  }>({ items: GALLERY_ITEMS, index: null });

  const t = TRANSLATIONS[language];

  const cartCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  );

  // Sync HTML lang/dir and persist language selection
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language]);

  // Persist cart in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage access errors
    }
  }, [cartItems]);

  // Dynamic SEO title & meta tags per page and language
  useEffect(() => {
    const seo = t.seo[currentPage];
    document.title = seo.title;
    setMetaContent('meta[name="description"]', seo.description);
    setMetaContent('meta[property="og:title"]', seo.title);
    setMetaContent('meta[property="og:description"]', seo.description);
    setMetaContent('meta[name="twitter:title"]', seo.title);
    setMetaContent('meta[name="twitter:description"]', seo.description);
  }, [currentPage, t]);

  // Sync with browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parsePageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    const nextHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback(
    (item: MenuItem, quantity: number) => {
      if (!item.orderable || quantity <= 0) return;
      setCartItems((prev) => {
        const existing = prev.find((entry) => entry.dishId === item.id);
        if (existing) {
          return prev.map((entry) =>
            entry.dishId === item.id
              ? { ...entry, quantity: Math.min(50, entry.quantity + quantity) }
              : entry
          );
        }
        return [...prev, { dishId: item.id, quantity: Math.min(50, quantity) }];
      });

      setToastMessage(`${item.name[language]} × ${quantity} — ${t.cart.addedToast}`);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToastMessage(null);
      }, 3200);
    },
    [language, t.cart.addedToast]
  );

  const handleUpdateQuantity = useCallback((dishId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((entry) => entry.dishId !== dishId));
      return;
    }
    setCartItems((prev) =>
      prev.map((entry) =>
        entry.dishId === dishId
          ? { ...entry, quantity: Math.min(50, quantity) }
          : entry
      )
    );
  }, []);

  const handleRemoveItem = useCallback((dishId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.dishId !== dishId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleOpenWhatsApp = useCallback(() => {
    if (RESTAURANT_CONFIG.whatsappConfirmed) {
      const url = `https://wa.me/${RESTAURANT_CONFIG.whatsappDigits}?text=${encodeURIComponent(
        t.whatsappModal.prefilledMessage
      )}`;
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setWhatsappOpen(true);
  }, [t.whatsappModal.prefilledMessage]);

  const handleOpenLightbox = useCallback((items: GalleryItem[], index: number) => {
    setLightboxState({ items, index });
  }, []);

  const handleOpenSingleGalleryItem = useCallback((item: GalleryItem) => {
    const idx = GALLERY_ITEMS.findIndex((entry) => entry.id === item.id);
    setLightboxState({
      items: GALLERY_ITEMS,
      index: idx >= 0 ? idx : 0,
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F0E6] text-[#2B1F1A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-[#2B1F1A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F6F0E6]"
      >
        {t.skipToContent}
      </a>

      <Header
        currentPage={currentPage}
        language={language}
        cartCount={cartCount}
        t={t}
        onNavigate={handleNavigate}
        onLanguageChange={setLanguage}
        onOpenCart={() => setCartOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            language={language}
            t={t}
            onNavigate={handleNavigate}
            onOpenWhatsApp={handleOpenWhatsApp}
            onOpenGalleryItem={handleOpenSingleGalleryItem}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'menu' && (
          <MenuPage
            language={language}
            t={t}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage language={language} t={t} onNavigate={handleNavigate} />
        )}

        {currentPage === 'gallery' && (
          <GalleryPage
            language={language}
            t={t}
            onOpenLightbox={handleOpenLightbox}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            language={language}
            t={t}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}
      </main>

      <Footer language={language} t={t} onNavigate={handleNavigate} />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        language={language}
        t={t}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseMenu={() => handleNavigate('menu')}
      />

      <CartToast
        message={toastMessage}
        t={t}
        onViewCart={() => {
          setToastMessage(null);
          setCartOpen(true);
        }}
      />

      <WhatsAppModal
        open={whatsappOpen}
        t={t}
        onClose={() => setWhatsappOpen(false)}
      />

      <PhotoLightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        language={language}
        t={t}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChangeIndex={(index) =>
          setLightboxState((prev) => ({ ...prev, index }))
        }
      />
    </div>
  );
}
