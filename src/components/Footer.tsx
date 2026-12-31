import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import type { Language, PageRoute } from '../types';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';
import type { Translations } from '../data/translations';
import { MoroccanDivider } from './MoroccanMotif';

interface FooterProps {
  language: Language;
  t: Translations;
  onNavigate: (page: PageRoute) => void;
}

const NAV_PAGES: PageRoute[] = ['home', 'menu', 'about', 'gallery', 'contact'];

export function Footer({ language, t, onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#2A1E19] text-[#F6F0E6]">
      <div className="pointer-events-none absolute inset-0 zellige-subtle opacity-45" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-serif-display text-3xl font-semibold tracking-[0.07em] text-[#F6F0E6]"
            >
              {RESTAURANT_CONFIG.name[language]}
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#E2D4C0]/85">
              {t.footer.tagline}
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#E2D4C0]/60">
              {t.footer.photoNote}
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.04em] text-[#E2D4C0]/70">
              {t.footer.navigationTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_PAGES.map((page) => (
                <li key={page}>
                  <a
                    href={`#${page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(page);
                    }}
                    className="text-[#F6F0E6]/88 transition-colors hover:text-[#E2D4C0]"
                  >
                    {t.nav[page]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.04em] text-[#E2D4C0]/70">
              {t.footer.contactTitle}
            </h2>
            <address className="mt-4 space-y-3 text-sm not-italic text-[#F6F0E6]/88">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D48A67]" aria-hidden="true" />
                <span>
                  {RESTAURANT_CONFIG.address.street}
                  <br />
                  <span className="tabular-nums">
                    {RESTAURANT_CONFIG.address.postalCode}
                  </span>{' '}
                  {RESTAURANT_CONFIG.address.city[language]},{' '}
                  {RESTAURANT_CONFIG.address.country[language]}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D48A67]" aria-hidden="true" />
                <a
                  href={`tel:${RESTAURANT_CONFIG.phoneHref}`}
                  dir="ltr"
                  className="tabular-nums transition-colors hover:text-[#E2D4C0]"
                >
                  {RESTAURANT_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D48A67]" aria-hidden="true" />
                <a
                  href={`mailto:${RESTAURANT_CONFIG.email}`}
                  className="break-all transition-colors hover:text-[#E2D4C0]"
                >
                  {RESTAURANT_CONFIG.email}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={RESTAURANT_CONFIG.maps.placeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#E2D4C0] underline decoration-[#E2D4C0]/40 underline-offset-4 transition-colors hover:text-[#F6F0E6]"
                >
                  <span>{t.footer.viewOnMaps}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </p>
            </address>
          </div>

          {/* Visitor photo references */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.04em] text-[#E2D4C0]/70">
              {t.footer.referencesTitle}
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-[#E2D4C0]/68">
              {t.footer.referencesNote}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {RESTAURANT_CONFIG.photoSources.map((source) => (
                <li key={source.id}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#F6F0E6]/88 transition-colors hover:text-[#E2D4C0]"
                  >
                    <span>{source.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <MoroccanDivider tone="light" className="my-10" />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-[#E2D4C0]/65 sm:flex-row sm:items-center">
          <p>
            © <span className="tabular-nums">{year}</span>{' '}
            {RESTAURANT_CONFIG.name[language]} —{' '}
            {RESTAURANT_CONFIG.address.area[language]}
          </p>
          <p>{t.common.allRightsReserved}</p>
        </div>
      </div>
    </footer>
  );
}
