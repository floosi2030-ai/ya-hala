import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plus,
  ShoppingBag,
  Wallet,
} from 'lucide-react';
import type { GalleryItem, Language, MenuCategoryId, MenuItem, PageRoute } from '../types';
import {
  getDishUnitPrice,
  MENU_ITEMS,
  RESTAURANT_CONFIG,
} from '../data/restaurantConfig';
import type { Translations } from '../data/translations';
import { PhotoFrame } from '../components/PhotoFrame';

interface HomePageProps {
  language: Language;
  t: Translations;
  onNavigate: (page: PageRoute) => void;
  onOpenWhatsApp: () => void;
  onOpenGalleryItem: (item: GalleryItem) => void;
  onAddToCart: (item: MenuItem, quantity: number) => void;
}

const SHEET_CATEGORIES: Exclude<MenuCategoryId, 'all' | 'desserts'>[] = [
  'tagines',
  'traditional',
  'salads',
  'drinks',
];

export function HomePage({
  language,
  t,
  onNavigate,
  onOpenWhatsApp,
  onAddToCart,
}: HomePageProps) {
  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const featuredDishes = MENU_ITEMS.filter((item) => item.featured);

  return (
    <div className="page-enter">
      {/* FULL-BLEED RESTAURANT HERO */}
      <section className="relative overflow-hidden bg-[#2A1E19]">
        <img
          src={RESTAURANT_CONFIG.heroPhoto.imageSrc ?? ''}
          alt={RESTAURANT_CONFIG.heroPhoto.alt[language]}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1E1511]/90 via-[#1E1511]/55 to-[#1E1511]/30 sm:bg-gradient-to-r sm:from-[#1E1511]/88 sm:via-[#1E1511]/58 sm:to-[#1E1511]/25 rtl:sm:bg-gradient-to-l"
        />

        <div className="relative mx-auto flex min-h-[500px] max-w-6xl flex-col justify-end px-4 pb-12 pt-20 sm:min-h-[580px] sm:justify-center sm:px-6 sm:py-24 lg:min-h-[620px] lg:px-8">
          <div className="max-w-xl text-[#FBF8F3]">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] text-[#E9C9B3]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.home.eyebrow}</span>
            </p>

            <h1 className="mt-3 font-serif-display text-[clamp(2.65rem,5.4vw,4.5rem)] font-medium leading-[1.06] text-[#FBF8F3]">
              {RESTAURANT_CONFIG.name[language]}
            </h1>

            <p className="mt-2 font-serif-display text-2xl font-normal text-[#EFE2D2] sm:text-3xl">
              {t.home.heroTitle}
            </p>

            <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-[#F5EFE4]/88 sm:text-base">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#A85130] px-7 py-3 text-sm font-semibold text-[#FBF8F3] shadow-sm transition-colors hover:bg-[#8A4024] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF8F3]"
              >
                <span>{t.common.discoverMenu}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={RESTAURANT_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#FBF8F3]/45 bg-[#1E1511]/35 px-6 py-3 text-sm font-medium text-[#FBF8F3] backdrop-blur-xs transition-colors hover:bg-[#FBF8F3]/15 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF8F3]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.directions}</span>
              </a>
            </div>
          </div>

          <p className="absolute bottom-3 end-4 text-[11px] text-[#FBF8F3]/65 sm:end-8">
            {t.home.heroPhotoNote}
          </p>
        </div>
      </section>

      {/* PRACTICAL RESTAURANT INFO BAR */}
      <section className="border-b border-[#2A1E19]/10 bg-[#FBF8F3]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#2A1E19]/10 px-4 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x rtl:lg:divide-x-reverse sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 py-5 lg:px-5 lg:first:ps-0">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A85130]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#535E3A]">
                {t.contact.addressLabel}
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#2A1E19]">
                {RESTAURANT_CONFIG.address.street}
              </p>
              <p className="text-xs text-[#5A473C]">
                {RESTAURANT_CONFIG.address.city[language]},{' '}
                {RESTAURANT_CONFIG.address.country[language]}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 py-5 lg:px-5">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A85130]" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold text-[#535E3A]">
                {t.contact.phoneLabel}
              </p>
              <a
                href={`tel:${RESTAURANT_CONFIG.phoneHref}`}
                dir="ltr"
                className="mt-0.5 inline-block text-sm font-semibold tabular-nums text-[#2A1E19] hover:text-[#A85130]"
              >
                {RESTAURANT_CONFIG.phoneDisplay}
              </a>
              <p className="text-xs text-[#5A473C]">{t.common.callUs}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 py-5 lg:px-5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A85130]" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold text-[#535E3A]">
                {t.home.hoursTitle}
              </p>
              <p dir="ltr" className="mt-0.5 text-sm font-semibold tabular-nums text-[#2A1E19]">
                11:00 – 00:00
              </p>
              <p className="text-xs text-[#5A473C]">
                {t.common.unconfirmedNotice}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 py-5 lg:px-5 lg:last:pe-0">
            <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-[#A85130]" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-semibold text-[#535E3A]">
                {t.home.factsPriceLabel}
              </p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#2A1E19]">
                {t.home.factsPriceValue}
              </p>
              <p className="text-xs text-[#5A473C]">{t.home.factsPriceNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DISHES GRID */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#A85130]">
              {t.home.featuredEyebrow}
            </p>
            <h2 className="mt-1.5 font-serif-display text-3xl font-medium text-[#2A1E19] sm:text-4xl">
              {t.home.featuredTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A473C] sm:text-[15px]">
              {t.home.featuredIntro}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-[#A85130] transition-colors hover:text-[#8A4024] sm:self-auto"
          >
            <span>{t.home.seeFullMenu}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.map((dish) => {
            const unitPrice = getDishUnitPrice(dish);
            const description =
              dish.description?.[language] ?? dish.sampleDescription?.[language] ?? '';

            return (
              <article
                key={dish.id}
                className="card-restaurant group flex h-full flex-col overflow-hidden rounded-lg transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="block w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
                >
                  <PhotoFrame
                    src={dish.imageSrc}
                    alt={dish.name[language]}
                    label={dish.name[language]}
                    pendingLabel=""
                    emblem={dish.emblem}
                    tone={dish.tone}
                    aspectClass="aspect-[4/3]"
                    lazy
                    className="rounded-none"
                  />
                </button>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif-display text-2xl font-medium leading-snug text-[#2A1E19]">
                      {dish.name[language]}
                    </h3>
                  </div>

                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#5A473C]">
                    {description}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#2A1E19]/10 pt-3">
                    {unitPrice !== null && (
                      <span className="text-base font-semibold tabular-nums text-[#2A1E19]">
                        {unitPrice}{' '}
                        <span className="text-xs font-medium text-[#5A473C]">
                          {RESTAURANT_CONFIG.currency}
                        </span>
                      </span>
                    )}

                    {dish.orderable && unitPrice !== null && (
                      <button
                        type="button"
                        onClick={() => onAddToCart(dish, 1)}
                        className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-md bg-[#A85130] px-3.5 py-1.5 text-xs font-semibold text-[#FBF8F3] transition-colors hover:bg-[#8A4024] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.cart.addToCart}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CLASSIC PAPER MENU SHEET (La carte de la maison) */}
      <section className="relative overflow-hidden bg-[#2A1E19] py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 zellige-subtle opacity-50" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-[#FBF8F3] px-6 py-10 text-[#2A1E19] shadow-xl sm:px-12 sm:py-14">
            <div className="border-b border-[#2A1E19]/14 pb-6 text-center">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#A85130]">
                {t.menu.eyebrow}
              </p>
              <h2 className="mt-2 font-serif-display text-4xl font-medium text-[#2A1E19] sm:text-5xl">
                {RESTAURANT_CONFIG.name[language]}
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#5A473C]">
                {t.menu.disclaimerNote}
              </p>
            </div>

            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-x-14 md:gap-y-10">
              {SHEET_CATEGORIES.map((category) => {
                const items = MENU_ITEMS.filter(
                  (item) => item.category === category && item.orderable
                );
                if (items.length === 0) return null;

                return (
                  <div key={category}>
                    <h3 className="border-b border-[#A85130]/30 pb-2 font-serif-display text-2xl font-medium text-[#A85130]">
                      {t.menu.categories[category]}
                    </h3>
                    <ul className="mt-4 space-y-4">
                      {items.map((item) => {
                        const unitPrice = getDishUnitPrice(item);
                        return (
                          <li key={item.id} className="flex items-center gap-3">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline gap-2">
                                <span className="font-serif-display text-xl font-medium text-[#2A1E19]">
                                  {item.name[language]}
                                </span>
                                <span className="menu-leader hidden sm:block" aria-hidden="true" />
                                {unitPrice !== null && (
                                  <span className="shrink-0 text-sm font-semibold tabular-nums text-[#2A1E19]">
                                    {unitPrice} {RESTAURANT_CONFIG.currency}
                                  </span>
                                )}
                              </div>
                            </div>

                            {unitPrice !== null && (
                              <button
                                type="button"
                                onClick={() => onAddToCart(item, 1)}
                                aria-label={`${t.cart.addToCart}: ${item.name[language]}`}
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#2A1E19]/18 text-[#2A1E19] transition-colors hover:border-[#A85130] hover:bg-[#A85130] hover:text-[#FBF8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 border-t border-[#2A1E19]/14 pt-8">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#2A1E19] px-6 py-2.5 text-sm font-medium text-[#FBF8F3] transition-colors hover:bg-[#A85130]"
              >
                <span>{t.home.seeFullMenu}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#535E3A] px-6 py-2.5 text-sm font-medium text-[#FBF8F3] transition-colors hover:bg-[#3F482B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.whatsapp}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT & REAL GOOGLE MAPS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="card-restaurant flex flex-col justify-between rounded-lg p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#A85130]">
                {t.home.locationEyebrow}
              </p>
              <h2 className="mt-1.5 font-serif-display text-3xl font-medium text-[#2A1E19]">
                {t.home.locationTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A473C]">
                {t.home.aboutBody}
              </p>

              <div className="mt-6 space-y-5 border-t border-[#2A1E19]/10 pt-5 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[#535E3A]">
                    {t.contact.addressLabel}
                  </p>
                  <p className="mt-1 font-medium text-[#2A1E19]">
                    {RESTAURANT_CONFIG.address.street}
                    <br />
                    <span className="tabular-nums">
                      {RESTAURANT_CONFIG.address.postalCode}
                    </span>{' '}
                    {RESTAURANT_CONFIG.address.city[language]},{' '}
                    {RESTAURANT_CONFIG.address.country[language]}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#535E3A]">
                    {t.home.hoursTitle} · {t.common.unconfirmedNotice}
                  </p>
                  <ul className="mt-2 divide-y divide-[#2A1E19]/10">
                    {RESTAURANT_CONFIG.reportedOpeningHours.map((row) => (
                      <li
                        key={row.days.en}
                        className="flex items-center justify-between gap-4 py-1.5 text-sm"
                      >
                        <span className="text-[#5A473C]">{row.days[language]}</span>
                        <span dir="ltr" className="tabular-nums font-medium text-[#2A1E19]">
                          {row.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-[#5A473C]">
                    {t.home.hoursPendingNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href={RESTAURANT_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#A85130] px-5 py-2.5 text-sm font-semibold text-[#FBF8F3] transition-colors hover:bg-[#8A4024] whitespace-nowrap"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.directions}</span>
              </a>

              <a
                href={`tel:${RESTAURANT_CONFIG.phoneHref}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#2A1E19]/18 bg-[#F5EFE4] px-5 py-2.5 text-sm font-medium text-[#2A1E19] transition-colors hover:bg-[#EBE1D2] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.callUs}</span>
              </a>
            </div>
          </div>

          <div className="min-h-[360px] overflow-hidden rounded-lg border border-[#2A1E19]/12 bg-[#EBE1D2] shadow-sm lg:col-span-7">
            <iframe
              title={t.contact.mapTitle}
              src={RESTAURANT_CONFIG.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[380px] w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
