import { useState } from 'react';
import { Minus, Phone, Plus, ShoppingBag } from 'lucide-react';
import type { Language, MenuCategoryId, MenuItem } from '../types';
import {
  getDishUnitPrice,
  MENU_ITEMS,
  RESTAURANT_CONFIG,
} from '../data/restaurantConfig';
import type { Translations } from '../data/translations';
import { PhotoFrame } from '../components/PhotoFrame';

interface MenuPageProps {
  language: Language;
  t: Translations;
  onAddToCart: (item: MenuItem, quantity: number) => void;
}

const CATEGORIES: MenuCategoryId[] = [
  'all',
  'tagines',
  'traditional',
  'salads',
  'desserts',
  'drinks',
];

export function MenuPage({ language, t, onAddToCart }: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('all');
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const filteredItems =
    selectedCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const photographedItems = filteredItems.filter((item) => item.orderable);
  const infoOnlyItems = filteredItems.filter((item) => !item.orderable);

  const getQty = (id: string) => quantities[id] ?? 1;

  const setQty = (id: string, next: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, Math.min(20, next)),
    }));
  };

  return (
    <div className="page-enter">
      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#A85130]">
              {t.menu.eyebrow}
            </p>
            <h1 className="mt-1.5 font-serif-display text-4xl font-medium text-[#2A1E19] sm:text-5xl">
              {t.menu.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5A473C] sm:text-[15px]">
              {t.menu.subtitle}
            </p>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#5A473C]">
            {t.menu.disclaimerNote}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.menu.eyebrow}
          className="mt-8 flex items-center gap-1.5 overflow-x-auto rounded-lg bg-[#EBE1D2] p-1.5 sm:inline-flex"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-md px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130] ${
                  active
                    ? 'bg-[#FBF8F3] text-[#2A1E19] shadow-xs'
                    : 'text-[#5A473C] hover:text-[#2A1E19]'
                }`}
              >
                {t.menu.categories[category]}
              </button>
            );
          })}
        </div>
      </section>

      {/* Menu Cards */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 sm:pb-20 lg:px-8">
        {filteredItems.length === 0 ? (
          <p className="py-16 text-center text-sm text-[#5A473C]">
            {t.menu.emptyMessage}
          </p>
        ) : (
          <>
            {photographedItems.length > 0 && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {photographedItems.map((item) => {
                  const unitPrice = getDishUnitPrice(item);
                  const qty = getQty(item.id);
                  const displayDescription =
                    item.description?.[language] ??
                    item.sampleDescription?.[language] ??
                    t.common.descriptionToConfirm;

                  return (
                    <article
                      key={item.id}
                      className="card-restaurant group flex h-full flex-col overflow-hidden rounded-lg transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <PhotoFrame
                        src={item.imageSrc}
                        alt={item.name[language]}
                        label={item.name[language]}
                        pendingLabel=""
                        emblem={item.emblem}
                        tone={item.tone}
                        aspectClass="aspect-[4/3]"
                        lazy
                        className="rounded-none"
                      />

                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[11px] font-medium text-[#535E3A]">
                              {t.menu.categories[item.category]}
                            </p>
                            <h2 className="mt-0.5 font-serif-display text-2xl font-medium leading-snug text-[#2A1E19]">
                              {item.name[language]}
                            </h2>
                          </div>
                          {unitPrice !== null && (
                            <p className="shrink-0 text-base font-semibold tabular-nums text-[#2A1E19]">
                              {unitPrice}{' '}
                              <span className="text-xs font-medium text-[#5A473C]">
                                {RESTAURANT_CONFIG.currency}
                              </span>
                            </p>
                          )}
                        </div>

                        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#5A473C]">
                          {displayDescription}
                        </p>

                        {unitPrice !== null && (
                          <div className="mt-5 flex items-center gap-2.5 border-t border-[#2A1E19]/10 pt-4">
                            <div className="inline-flex shrink-0 items-center rounded-md border border-[#2A1E19]/16 bg-[#F5EFE4]">
                              <button
                                type="button"
                                onClick={() => setQty(item.id, qty - 1)}
                                aria-label={t.cart.decreaseQty}
                                className="inline-flex h-10 w-9 items-center justify-center text-[#2A1E19] transition-colors hover:bg-[#EBE1D2]"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="min-w-[1.8rem] text-center text-sm font-semibold tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(item.id, qty + 1)}
                                aria-label={t.cart.increaseQty}
                                className="inline-flex h-10 w-9 items-center justify-center text-[#2A1E19] transition-colors hover:bg-[#EBE1D2]"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                onAddToCart(item, qty);
                                setQty(item.id, 1);
                              }}
                              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-md bg-[#A85130] px-4 py-2 text-xs font-semibold text-[#FBF8F3] transition-colors hover:bg-[#8A4024] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
                            >
                              <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.cart.addToCart}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Daily Desserts Note */}
            {infoOnlyItems.length > 0 && (
              <div className={photographedItems.length > 0 ? 'mt-10' : ''}>
                {infoOnlyItems.map((item) => (
                  <div
                    key={item.id}
                    className="card-restaurant flex flex-col gap-2 rounded-lg px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
                  >
                    <div>
                      <p className="text-[11px] font-medium text-[#535E3A]">
                        {t.menu.categories[item.category]}
                      </p>
                      <h2 className="mt-0.5 font-serif-display text-2xl font-medium text-[#2A1E19]">
                        {item.name[language]}
                      </h2>
                      <p className="mt-1 max-w-[58ch] text-sm text-[#5A473C]">
                        {item.description?.[language]}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-[#5A473C]">
                      {t.common.priceToConfirm}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </section>

      {/* Direct Call Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-lg bg-[#2A1E19] px-6 py-10 text-[#FBF8F3] sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-10">
          <div className="pointer-events-none absolute inset-0 zellige-subtle opacity-45" />
          <div className="relative max-w-xl">
            <h2 className="font-serif-display text-3xl font-medium">
              {t.menu.inquiryTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#E2D4C0]/85">
              {t.menu.inquiryBody}
            </p>
          </div>
          <a
            href={`tel:${RESTAURANT_CONFIG.phoneHref}`}
            dir="ltr"
            className="relative mt-6 inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#A85130] px-6 py-2.5 text-sm font-semibold tabular-nums text-[#FBF8F3] transition-colors hover:bg-[#8A4024] sm:mt-0 whitespace-nowrap"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{RESTAURANT_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
