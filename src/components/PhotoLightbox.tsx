import { useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem, Language } from '../types';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';
import type { Translations } from '../data/translations';
import { PhotoFrame } from './PhotoFrame';

interface PhotoLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  language: Language;
  t: Translations;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function PhotoLightbox({
  items,
  activeIndex,
  language,
  t,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const isRtl = language === 'ar';

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const delta = isRtl ? -1 : 1;
        onChangeIndex((activeIndex + delta + items.length) % items.length);
      } else if (e.key === 'ArrowLeft') {
        const delta = isRtl ? 1 : -1;
        onChangeIndex((activeIndex + delta + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, items.length, isRtl, onChangeIndex, onClose]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const item = items[activeIndex];
  const goPrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1F1A]/88 p-4 backdrop-blur-xs sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title[language]}
      onClick={onClose}
    >
      <div
        className="page-enter relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2px] bg-[#F6F0E6] text-[#2B1F1A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#2B1F1A]/12 px-5 py-3.5 sm:px-6">
          <p className="text-xs text-[#5C493E] tabular-nums">
            {activeIndex + 1} {t.gallery.counterLabel} {items.length} ·{' '}
            {t.gallery.categories[item.category]}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="inline-flex h-9 w-9 items-center justify-center text-[#2B1F1A] transition-colors hover:text-[#A85130] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Media area */}
        <div className="relative overflow-y-auto p-5 sm:p-7">
          <PhotoFrame
            src={item.imageSrc}
            alt={item.title[language]}
            label={item.title[language]}
            pendingLabel={t.common.pendingPhotoLabel}
            emblem={item.emblem}
            tone={item.tone}
            aspectClass="aspect-[16/10]"
            lazy={false}
            attribution={item.attribution}
          />

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-xl">
              <h3 className="font-serif-display text-2xl font-medium text-[#2B1F1A] sm:text-3xl">
                {item.title[language]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C493E]">
                {item.caption[language]}
              </p>
              {!item.imageSrc && (
                <p className="mt-2 text-xs text-[#5C493E]/85">
                  {t.gallery.lightboxPendingNote}
                </p>
              )}
            </div>

            {!item.imageSrc && (
              <div className="flex shrink-0 flex-wrap gap-2">
                {item.sourceUrl ? (
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[2px] bg-[#535E3A] px-5 py-2 text-xs font-medium text-[#F6F0E6] transition-colors hover:bg-[#3F482B]"
                  >
                    <span>{t.common.openInMaps}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  RESTAURANT_CONFIG.photoSources.map((src) => (
                    <a
                      key={src.id}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1 border-b border-[#2B1F1A]/30 px-1 py-1 text-xs font-medium text-[#2B1F1A] transition-colors hover:border-[#A85130] hover:text-[#A85130]"
                    >
                      <span>{src.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </a>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Navigation footer */}
        <div className="flex items-center justify-between border-t border-[#2B1F1A]/12 px-5 py-3 sm:px-6">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#2B1F1A] transition-colors hover:text-[#A85130] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
          >
            {isRtl ? (
              <ChevronRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <ChevronLeft className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            )}
            <span>{t.common.previous}</span>
          </button>

          <button
            type="button"
            onClick={goNext}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#2B1F1A] transition-colors hover:text-[#A85130] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85130]"
          >
            <span>{t.common.next}</span>
            {isRtl ? (
              <ChevronLeft className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
