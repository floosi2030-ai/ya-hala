import type { DishEmblemId } from './components/DishEmblem';

export type Language = 'fr' | 'ar' | 'en';

export type PageRoute = 'home' | 'menu' | 'about' | 'gallery' | 'contact';

export type LocalizedText = {
  fr: string;
  ar: string;
  en: string;
};

export type MenuCategoryId =
  | 'all'
  | 'tagines'
  | 'traditional'
  | 'salads'
  | 'desserts'
  | 'drinks';

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  name: LocalizedText;
  description: LocalizedText | null;
  /** Short editable placeholder description used only when description is null */
  sampleDescription?: LocalizedText;
  /** Verified official price in MAD (leave null until restaurant confirms) */
  officialPriceMad: number | null;
  /** Editable development sample price in MAD (never presented as confirmed) */
  samplePriceMad: number | null;
  status: 'reported' | 'placeholder';
  orderable: boolean;
  imageSrc: string | null;
  expectedPath: string;
  emblem: DishEmblemId;
  tone: 'terracotta' | 'olive' | 'espresso' | 'sand';
  featured?: boolean;
  attribution?: string;
}

export interface CartItem {
  dishId: string;
  quantity: number;
}

export type OrderType = 'takeaway' | 'delivery';

export type GalleryCategoryId =
  | 'all'
  | 'dishes'
  | 'interior'
  | 'exterior'
  | 'hospitality';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  title: LocalizedText;
  caption: LocalizedText;
  imageSrc: string | null;
  expectedPath: string;
  emblem: DishEmblemId;
  aspect: 'landscape' | 'wide' | 'square';
  tone: 'terracotta' | 'olive' | 'espresso' | 'sand';
  attribution?: string;
  sourceUrl?: string;
}

export interface PhotoSource {
  id: string;
  name: string;
  url: string;
  note: LocalizedText;
}

export interface OpeningHourRow {
  days: LocalizedText;
  hours: string;
}

export interface SocialLinkPlaceholder {
  platform: string;
  url: string | null;
  handle: string | null;
}
