import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Language, PageRoute } from '../types';
import { GALLERY_ITEMS, RESTAURANT_CONFIG } from '../data/restaurantConfig';
import type { Translations } from '../data/translations';
import { PhotoFrame } from '../components/PhotoFrame';

interface AboutPageProps {
  language: Language;
  t: Translations;
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ language, t, onNavigate }: AboutPageProps) {
  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const bread = GALLERY_ITEMS.find((g) => g.id === 'gallery-bread') ?? GALLERY_ITEMS[0];
  const mintTea = GALLERY_ITEMS.find((g) => g.id === 'hospitality') ?? GALLERY_ITEMS[GALLERY_ITEMS.length - 1];

  return (
    <div className="page-enter">
      {/* Intro Split */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#A85130]">
              {t.about.eyebrow}
            </p>
            <h1 className="mt-2 font-serif-display text-4xl font-medium text-[#2A1E19] sm:text-5xl">
              {t.about.title}
            </h1>
            <p className="mt-4 text-base font-medium text-[#5A473C]">
              {t.about.subtitle}
            </p>
            <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[#5A473C]">
              {t.about.medinaBody}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#A85130] px-6 py-2.5 text-sm font-semibold text-[#FBF8F3] transition-colors hover:bg-[#8A4024]"
              >
                <span>{t.common.discoverMenu}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[46px] items-center rounded-md border border-[#2A1E19]/18 bg-[#FBF8F3] px-6 py-2.5 text-sm font-medium text-[#2A1E19] transition-colors hover:bg-[#EBE1D2]"
              >
                {t.common.findUs}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <PhotoFrame
              src={bread.imageSrc}
              alt={bread.title[language]}
              label={bread.title[language]}
              pendingLabel=""
              emblem={bread.emblem}
              tone="sand"
              aspectClass="aspect-[4/3]"
              className="rounded-lg shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {t.about.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="card-restaurant rounded-lg p-6"
            >
              <p className="font-serif-display text-2xl font-medium text-[#A85130] tabular-nums">
                {pillar.number}
              </p>
              <h2 className="mt-2 font-serif-display text-2xl font-medium text-[#2A1E19]">
                {pillar.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A473C]">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Restaurant Info Sheet + Mint Tea */}
      <section className="border-t border-[#2A1E19]/10 bg-[#EBE1D2]/50 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="card-restaurant rounded-lg p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-serif-display text-3xl font-medium text-[#2A1E19]">
              {t.about.profileTitle}
            </h2>
            <dl className="mt-5 divide-y divide-[#2A1E19]/10 text-sm">
              {t.about.profileRows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="font-semibold text-[#535E3A]">{row.label}</dt>
                  <dd className="text-[#2A1E19] sm:col-span-2">
                    <span>{row.value}</span>
                    {row.note && (
                      <span className="mt-0.5 block text-xs text-[#5A473C]">
                        {row.note}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 border-t border-[#2A1E19]/10 pt-4 text-xs leading-relaxed text-[#5A473C]">
              {t.about.closingNoteBody}{' '}
              <a
                href={`tel:${RESTAURANT_CONFIG.phoneHref}`}
                dir="ltr"
                className="font-semibold tabular-nums text-[#A85130] hover:underline"
              >
                {RESTAURANT_CONFIG.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="lg:col-span-5">
            <PhotoFrame
              src={mintTea.imageSrc}
              alt={mintTea.title[language]}
              label={mintTea.title[language]}
              pendingLabel=""
              emblem={mintTea.emblem}
              tone="olive"
              aspectClass="aspect-[4/3]"
              lazy
              className="rounded-lg shadow-sm"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
