import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import type { Language } from '../types';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';
import type { Translations } from '../data/translations';

interface ContactPageProps {
  language: Language;
  t: Translations;
  onOpenWhatsApp: () => void;
}

export function ContactPage({ language, t, onOpenWhatsApp }: ContactPageProps) {
  return (
    <div className="page-enter mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-xl">
        <p className="text-xs font-semibold text-[#A85130]">
          {t.contact.eyebrow}
        </p>
        <h1 className="mt-1.5 font-serif-display text-4xl font-medium text-[#2A1E19] sm:text-5xl">
          {t.contact.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5A473C] sm:text-[15px]">
          {t.contact.subtitle}
        </p>
      </header>

      <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
        {/* Info Card */}
        <div className="card-restaurant flex flex-col justify-between rounded-lg p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A85130]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#535E3A]">
                  {t.contact.addressLabel}
                </p>
                <p className="mt-1 font-medium leading-relaxed text-[#2A1E19]">
                  {RESTAURANT_CONFIG.address.street}
                  <br />
                  <span className="tabular-nums">
                    {RESTAURANT_CONFIG.address.postalCode}
                  </span>{' '}
                  {RESTAURANT_CONFIG.address.city[language]},{' '}
                  {RESTAURANT_CONFIG.address.country[language]}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A85130]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#535E3A]">
                  {t.contact.phoneLabel}
                </p>
                <a
                  href={`tel:${RESTAURANT_CONFIG.phoneHref}`}
                  dir="ltr"
                  className="mt-1 inline-block text-base font-semibold tabular-nums text-[#2A1E19] hover:text-[#A85130]"
                >
                  {RESTAURANT_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A85130]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#535E3A]">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={`mailto:${RESTAURANT_CONFIG.email}`}
                  className="mt-1 inline-block break-all font-medium text-[#2A1E19] hover:text-[#A85130]"
                >
                  {RESTAURANT_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A85130]" aria-hidden="true" />
              <div className="w-full">
                <p className="text-xs font-semibold text-[#535E3A]">
                  {t.contact.hoursLabel} · {t.common.unconfirmedNotice}
                </p>
                <ul className="mt-2 divide-y divide-[#2A1E19]/10">
                  {RESTAURANT_CONFIG.reportedOpeningHours.map((row) => (
                    <li
                      key={row.days.en}
                      className="flex items-center justify-between gap-4 py-1.5"
                    >
                      <span className="text-[#5A473C]">{row.days[language]}</span>
                      <span dir="ltr" className="tabular-nums font-medium text-[#2A1E19]">
                        {row.hours}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-[#5A473C]">
                  {t.contact.hoursDisclaimer}
                </p>
              </div>
            </div>

            <div className="border-t border-[#2A1E19]/10 pt-5">
              <p className="text-xs font-semibold text-[#535E3A]">
                {t.contact.priceEstimateLabel}
              </p>
              <p className="mt-1 font-serif-display text-2xl font-medium tabular-nums text-[#2A1E19]">
                {t.contact.priceEstimateValue}
              </p>
              <p className="text-xs text-[#5A473C]">
                {t.contact.priceEstimateDisclaimer}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#535E3A] px-5 py-2.5 text-sm font-semibold text-[#FBF8F3] transition-colors hover:bg-[#3F482B]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.contact.whatsappLabel}</span>
            </button>
            {!RESTAURANT_CONFIG.whatsappConfirmed && (
              <p className="text-center text-xs text-[#5A473C]">
                {t.contact.whatsappUnconfirmedTag}
              </p>
            )}
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${RESTAURANT_CONFIG.phoneHref}`}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#2A1E19]/18 bg-[#F5EFE4] px-4 py-2 text-sm font-medium text-[#2A1E19] transition-colors hover:bg-[#EBE1D2]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.callUs}</span>
              </a>
              <a
                href={`mailto:${RESTAURANT_CONFIG.email}`}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#2A1E19]/18 bg-[#F5EFE4] px-4 py-2 text-sm font-medium text-[#2A1E19] transition-colors hover:bg-[#EBE1D2]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.emailUs}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Full-color Interactive Map */}
        <div className="flex flex-col lg:col-span-7">
          <div className="min-h-[420px] flex-1 overflow-hidden rounded-lg border border-[#2A1E19]/12 bg-[#EBE1D2] shadow-sm">
            <iframe
              title={t.contact.mapTitle}
              src={RESTAURANT_CONFIG.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[440px] w-full border-0"
              allowFullScreen
            />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#5A473C]">{t.contact.mapCaption}</p>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href={RESTAURANT_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#A85130] px-5 py-2 text-sm font-semibold text-[#FBF8F3] transition-colors hover:bg-[#8A4024] whitespace-nowrap"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.directions}</span>
              </a>
              <a
                href={RESTAURANT_CONFIG.maps.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#2A1E19]/18 bg-[#FBF8F3] px-4 py-2 text-sm font-medium text-[#2A1E19] transition-colors hover:bg-[#EBE1D2] whitespace-nowrap"
              >
                <span>{t.common.openInMaps}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
