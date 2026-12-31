export type DishEmblemId =
  | 'chicken-tagine'
  | 'meat-tagine'
  | 'couscous'
  | 'pastilla'
  | 'zaalouk'
  | 'bread'
  | 'desserts'
  | 'mint-tea'
  | 'orange-juice'
  | 'entrance'
  | 'dining-room'
  | 'decor'
  | 'hospitality';

interface DishEmblemProps {
  id: DishEmblemId;
  className?: string;
}

/**
 * Minimalist editorial line-art emblems representing each dish or space
 * while official authorized YA HALA photographs are pending supply.
 * Clearly styled as vector icons — never presented as photographs.
 */
export function DishEmblem({ id, className = 'h-12 w-12' }: DishEmblemProps) {
  switch (id) {
    case 'chicken-tagine':
    case 'meat-tagine':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="46" rx="22" ry="6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 44C12 31 24 26 29 14H35C40 26 52 31 52 44" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="32" cy="11.5" r="2.8" stroke="currentColor" strokeWidth="1.6" />
          {id === 'chicken-tagine' ? (
            <path d="M25 38C28 35 36 35 39 38" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.7" />
          ) : (
            <>
              <circle cx="26" cy="37" r="1.8" fill="currentColor" fillOpacity="0.55" />
              <circle cx="32" cy="35.5" r="1.8" fill="currentColor" fillOpacity="0.55" />
              <circle cx="38" cy="37" r="1.8" fill="currentColor" fillOpacity="0.55" />
            </>
          )}
        </svg>
      );

    case 'couscous':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="44" rx="22" ry="7" stroke="currentColor" strokeWidth="1.6" />
          <path d="M15 41L32 21L49 41" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M24 14C24 11 26 11 26 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M32 13C32 10 34 10 34 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M40 14C40 11 42 11 42 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.65" />
          <circle cx="32" cy="34" r="1.5" fill="currentColor" fillOpacity="0.55" />
          <circle cx="27" cy="38" r="1.5" fill="currentColor" fillOpacity="0.55" />
          <circle cx="37" cy="38" r="1.5" fill="currentColor" fillOpacity="0.55" />
        </svg>
      );

    case 'pastilla':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="33" r="19" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="32" cy="33" r="13.5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" />
          <path d="M21 22L43 44M43 22L21 44M32 18V48M17 33H47" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
        </svg>
      );

    case 'zaalouk':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 31H52C52 43 43 50 32 50C21 50 12 43 12 31Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M18 31C22 26 27 25 32 25C37 25 42 26 46 31" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M28 21C30 18 34 18 36 21" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      );

    case 'bread':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="35" rx="20" ry="13" stroke="currentColor" strokeWidth="1.6" />
          <path d="M22 30L42 40M42 30L22 40M32 25V45" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.55" />
        </svg>
      );

    case 'desserts':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M14 45H50" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M20 41C20 30 27 25 32 25C37 25 44 30 44 41" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M24 34C27 31 37 31 40 34" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
          <circle cx="32" cy="21" r="2.2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    case 'mint-tea':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M18 28H36V40C36 45 32 48 27 48C22 48 18 45 18 40V28Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M18 28C18 21 22 18 27 18C32 18 36 21 36 28" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="27" cy="14.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M18 32H13C11 32 10 34 10 36C10 39 13 40 18 40" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M36 33L42 25L45 27L36 38" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M46 35H55L53.5 48H47.5L46 35Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'orange-juice':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M22 20H42L39 50H25L22 20Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M23.5 31H40.5" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.65" />
          <path d="M36 20L41 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="42" cy="20" r="6" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.65" />
        </svg>
      );

    case 'entrance':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M14 52V28C14 18 22 12 32 8C42 12 50 18 50 28V52" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M22 52V32C22 25 26 21 32 18C38 21 42 25 42 32V52" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.7" />
          <line x1="10" y1="52" x2="54" y2="52" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'dining-room':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="29" width="36" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M20 34V49M44 34V49M28 18H36M32 12V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M27 29C27 24 37 24 37 29" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.65" />
        </svg>
      );

    case 'decor':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="18" width="28" height="28" stroke="currentColor" strokeWidth="1.5" />
          <rect x="18" y="18" width="28" height="28" transform="rotate(45 32 32)" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    case 'hospitality':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse cx="32" cy="46" rx="22" ry="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 27H34V37C34 41 31 43 27 43C23 43 20 41 20 37V27Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M34 31L39 24L41 26L34 35" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M43 32H50L49 42H44L43 32Z" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
}
