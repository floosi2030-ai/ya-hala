import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { GalleryCategoryId, GalleryItem, Language } from '../types';
import { GALLERY_ITEMS, RESTAURANT_CONFIG } from '../data/restaurantConfig';
import type { Translations } from '../data/translations';
import { PhotoFrame } from '../components/PhotoFrame';

interface GalleryPageProps {
  language: Language;
  t: Translations;
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

const CATEGORIES: GalleryCategoryId[] = [
  'all',
  'dishes',
  'hospitality',
];

export function GalleryPage({ language, t, onOpenLightbox }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategoryId>('all');

  const filteredItems =
    selectedCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="page-enter">
      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#A85130]">
              {t.gallery.eyebrow}
            </p>
            <h1 className="mt-1.5 font-serif-display text-4xl font-medium text-[#2A1E19] sm:text-5xl">
              {t.gallery.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5A473C] sm:text-[15px]">
              {t.gallery.subtitle}
            </p>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#5A473C]">
            {t.gallery.integrityNote}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.gallery.eyebrow}
          className="mt-8 inline-flex items-center gap-1.5 rounded-lg bg-[#EBE1D2] p-1.5"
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
                {t.gallery.categories[category]}
              </button>
            );
          })}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {filteredItems.map((item, idx) => {
            const isAll = selectedCategory === 'all';
            const gridSpan = isAll
              ? idx < 2
                ? 'lg:col-span-6'
                : 'lg:col-span-4'
              : 'lg:col-span-6';
            const frameAspect = isAll
              ? idx < 2
                ? 'aspect-[16/10]'
                : 'aspect-[4/3]'
              : 'aspect-[4/3]';

            return (
              <figure
                key={item.id}
                className={`card-restaurant group flex flex-col overflow-hidden rounded-lg ${gridSpan}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(filteredItems, idx)}
                  className="block w-full text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
                >
                  <PhotoFrame
                    src={item.imageSrc}
                    alt={item.title[language]}
                    label={item.title[language]}
                    pendingLabel=""
                    emblem={item.emblem}
                    tone={item.tone}
                    aspectClass={frameAspect}
                    lazy
                    className="rounded-none"
                  />
                </button>
                <figcaption className="flex flex-col gap-1 p-4">
                  <div className="flex items-baseline justify-between gap-3 text-[11px] text-[#535E3A]">
                    <span className="font-medium">
                      {t.gallery.categories[item.category]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(filteredItems, idx)}
                      className="font-medium text-[#A85130] hover:underline"
                    >
                      {t.gallery.openLightboxHint}
                    </button>
                  </div>
                  <h2 className="font-serif-display text-2xl font-medium text-[#2A1E19]">
                    {item.title[language]}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#5A473C]">
                    {item.caption[language]}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* Real Visitor Photos */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-lg bg-[#2A1E19] px-6 py-10 text-[#FBF8F3] sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute inset-0 zellige-subtle opacity-45" />
          <div className="relative">
            <h2 className="font-serif-display text-3xl font-medium">
              {t.gallery.sourceSectionTitle}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#E2D4C0]/82">
              {t.gallery.sourceSectionBody}
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {RESTAURANT_CONFIG.photoSources.map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-md border border-[#FBF8F3]/15 bg-[#FBF8F3]/6 p-5 transition-colors hover:bg-[#FBF8F3]/12"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-display text-2xl font-medium">
                        {source.name}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#E2D4C0]/75" aria-hidden="true" />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#E2D4C0]/78">
                      {source.note[language]}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-[#E2D4C0] underline decoration-[#E2D4C0]/40 underline-offset-4">
                    {t.common.viewRealPhotos}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
