import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { Language, PageRoute } from '../types';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';
import type { Translations } from '../data/translations';

interface HeaderProps {
  currentPage: PageRoute;
  language: Language;
  cartCount: number;
  t: Translations;
  onNavigate: (page: PageRoute) => void;
  onLanguageChange: (lang: Language) => void;
  onOpenCart: () => void;
}

const NAV_PAGES: PageRoute[] = ['home', 'menu', 'about', 'gallery', 'contact'];
const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'fr', label: 'FR' },
  { id: 'ar', label: 'AR' },
  { id: 'en', label: 'EN' },
];

export function Header({
  currentPage,
  language,
  cartCount,
  t,
  onNavigate,
  onLanguageChange,
  onOpenCart,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#2A1E19]/12 bg-[#FBF8F3]/96 shadow-[0_1px_12px_rgba(42,30,25,0.06)] backdrop-blur-sm'
          : 'border-[#2A1E19]/10 bg-[#FBF8F3]'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="font-serif-display text-[1.6rem] font-semibold tracking-[0.07em] text-[#2A1E19] transition-colors hover:text-[#A85130] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130] rounded-sm"
        >
          {RESTAURANT_CONFIG.name[language]}
        </a>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex lg:gap-8"
        >
          {NAV_PAGES.map((page) => {
            const active = currentPage === page;
            return (
              <a
                key={page}
                href={`#${page}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(page);
                }}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130] rounded-sm ${
                  active
                    ? 'text-[#A85130]'
                    : 'text-[#5A473C] hover:text-[#2A1E19]'
                }`}
              >
                {t.nav[page]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#A85130] transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + labeled order cart button */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center gap-1 text-xs"
          >
            {LANGUAGES.map((item, idx) => {
              const active = language === item.id;
              return (
                <span key={item.id} className="inline-flex items-center gap-1">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#2A1E19]/20">
                      /
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onLanguageChange(item.id)}
                    aria-pressed={active}
                    className={`min-h-[32px] px-1 font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130] rounded-sm ${
                      active
                        ? 'text-[#A85130] font-semibold'
                        : 'text-[#5A473C] hover:text-[#2A1E19]'
                    }`}
                  >
                    {item.label}
                  </button>
                </span>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${t.cart.openCart} (${cartCount})`}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#A85130] px-3.5 text-xs font-medium text-[#FBF8F3] shadow-xs transition-colors duration-150 hover:bg-[#8A4024] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F3]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0 stroke-[1.75]" aria-hidden="true" />
            <span className="hidden sm:inline">{t.cart.openCart}</span>
            <span className="tabular-nums font-semibold">{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.menuCloseLabel : t.menuOpenLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#2A1E19] transition-colors hover:bg-[#EBE1D2] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5 stroke-[1.75]" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.75]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#2A1E19]/10 bg-[#FBF8F3] px-5 py-2 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#2A1E19]/8">
            {NAV_PAGES.map((page) => {
              const active = currentPage === page;
              return (
                <a
                  key={page}
                  href={`#${page}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(page);
                  }}
                  className={`flex min-h-[50px] items-center justify-between text-base font-medium transition-colors ${
                    active ? 'text-[#A85130]' : 'text-[#2A1E19]'
                  }`}
                >
                  <span>{t.nav[page]}</span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
