import type {
  GalleryItem,
  MenuItem,
  OpeningHourRow,
  PhotoSource,
  SocialLinkPlaceholder,
} from '../types';

/**
 * Central business configuration for YA HALA (Meknes, Morocco).
 *
 * Validation flags:
 * - `whatsappConfirmed`: set to true once WhatsApp is verified on +212 649-988816.
 * - `pricesConfirmed`: set to true only after YA HALA confirms official prices.
 * - `openingHoursConfirmed`: set to true once schedule is verified directly.
 *
 * Previously reported ratings (~4.6/5) remain excluded until verified current.
 */

export const RESTAURANT_CONFIG = {
  name: {
    fr: 'YA HALA',
    ar: 'يا هلا',
    en: 'YA HALA',
  },
  address: {
    street: '10 Sidi Amar Bouaouada Sebaghine',
    postalCode: '50030',
    city: {
      fr: 'Meknès',
      ar: 'مكناس',
      en: 'Meknes',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
      en: 'Morocco',
    },
    area: {
      fr: 'Médina de Meknès',
      ar: 'المدينة القديمة لمكناس',
      en: 'Medina of Meknes',
    },
    fullPlain: '10 Sidi Amar Bouaouada Sebaghine, 50030 Meknes, Morocco',
  },
  phoneDisplay: '+212 649-988816',
  phoneHref: '+212649988816',
  whatsappDigits: '212649988816',
  whatsappConfirmed: false,
  pricesConfirmed: false,
  currency: 'MAD',
  email: 'restaurant.yahala@gmail.com',

  estimatedPriceRange: {
    value: '50–100 MAD',
    confirmed: false,
  },

  openingHoursConfirmed: false,
  reportedOpeningHours: [
    {
      days: {
        fr: 'Dimanche – Jeudi',
        ar: 'الأحد – الخميس',
        en: 'Sunday – Thursday',
      },
      hours: '11:00 – 00:00',
    },
    {
      days: {
        fr: 'Vendredi',
        ar: 'الجمعة',
        en: 'Friday',
      },
      hours: '14:30 – 00:00',
    },
    {
      days: {
        fr: 'Samedi',
        ar: 'السبت',
        en: 'Saturday',
      },
      hours: '11:00 – 00:00',
    },
  ] as OpeningHourRow[],

  maps: {
    embedUrl:
      'https://maps.google.com/maps?q=YA+HALA+10+Sidi+Amar+Bouaouada+Sebaghine+Meknes+50030+Morocco&t=&z=16&ie=UTF8&iwloc=&output=embed',
    placeUrl:
      'https://www.google.com/maps/search/?api=1&query=YA+HALA+10+Sidi+Amar+Bouaouada+Sebaghine+Meknes+Morocco',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=YA+HALA+10+Sidi+Amar+Bouaouada+Sebaghine+Meknes+Morocco',
  },

  photoSources: [
    {
      id: 'restaurant-guru',
      name: 'Restaurant Guru',
      url: 'https://restaurantguru.com/Restaurant-YA-HALA-Meknes-Meknes-2',
      note: {
        fr: 'Photos de plats et de la salle partagées par les visiteurs.',
        ar: 'صور الأطباق والقاعة كما يشاركها الزوار.',
        en: 'Visitor photographs of dishes and the dining room.',
      },
    },
    {
      id: 'tripadvisor',
      name: 'Tripadvisor',
      url: 'https://www.tripadvisor.com/Restaurant_Review-g293735-d7815200-Reviews-Restaurant_YA_HALA_Meknes-Meknes_Fez_Meknes.html',
      note: {
        fr: 'Galerie communautaire de la cuisine et du lieu.',
        ar: 'صور الزوار للمطبخ والمكان.',
        en: 'Community photographs of the table and setting.',
      },
    },
    {
      id: 'trip-com',
      name: 'Trip.com',
      url: 'https://us.trip.com/restaurant/morocco/meknes/detail/restaurant-ya-hala-meknes-23877617/',
      note: {
        fr: 'Aperçus publiés par des voyageurs de passage à Meknès.',
        ar: 'لقطات نشرها المسافرون خلال زيارتهم لمكناس.',
        en: 'Snapshots shared by travelers visiting Meknes.',
      },
    },
  ] as PhotoSource[],

  socialLinks: [
    { platform: 'Instagram', url: null, handle: null },
    { platform: 'Facebook', url: null, handle: null },
    { platform: 'TikTok', url: null, handle: null },
  ] as SocialLinkPlaceholder[],

  heroPhoto: {
    imageSrc: '/images/menu/hero-moroccan-table.webp' as string | null,
    expectedPath: '/images/menu/hero-moroccan-table.webp',
    attribution: 'Illustration',
    alt: {
      fr: 'Table marocaine traditionnelle avec tajine en terre cuite, verres de thé à la menthe et olives',
      ar: 'مائدة مغربية تقليدية مع طاجين فخاري وكؤوس الشاي بالنعناع والزيتون',
      en: 'Traditional Moroccan table with clay tagine, mint tea glasses, and olives',
    },
  },
};

export function getDishUnitPrice(item: MenuItem): number | null {
  if (RESTAURANT_CONFIG.pricesConfirmed) {
    return item.officialPriceMad;
  }
  return item.officialPriceMad ?? item.samplePriceMad;
}

export function buildWhatsAppUrl(message: string, isMobile: boolean): string {
  const encoded = encodeURIComponent(message);
  if (isMobile) {
    return `https://wa.me/${RESTAURANT_CONFIG.whatsappDigits}?text=${encoded}`;
  }
  return `https://web.whatsapp.com/send?phone=${RESTAURANT_CONFIG.whatsappDigits}&text=${encoded}`;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'chicken-tagine',
    category: 'tagines',
    name: {
      fr: 'Tajine au poulet',
      ar: 'طاجين الدجاج',
      en: 'Chicken Tagine',
    },
    description: null,
    sampleDescription: {
      fr: 'Préparation servie en plat de terre cuite — composition exacte à confirmer sur place.',
      ar: 'يُقدَّم في الطاجين الفخاري — التفاصيل الكاملة عند الطلب.',
      en: 'Served in traditional clay — full details available at the restaurant.',
    },
    officialPriceMad: null,
    samplePriceMad: 65,
    status: 'reported',
    orderable: true,
    imageSrc: '/images/menu/chicken-tagine.webp',
    expectedPath: '/images/menu/chicken-tagine.webp',
    emblem: 'chicken-tagine',
    tone: 'terracotta',
    featured: true,
    attribution: 'Illustration',
  },
  {
    id: 'meat-tagine',
    category: 'tagines',
    name: {
      fr: 'Tajine de bœuf aux pruneaux',
      ar: 'طاجين اللحم بالبرقوق',
      en: 'Beef and Prune Tagine',
    },
    description: null,
    sampleDescription: {
      fr: 'Grand classique mijoté à l’assiette marocaine — accompagnements à confirmer.',
      ar: 'من كلاسيكيات المطبخ المغربي — المرافقات تُؤكَّد يومياً.',
      en: 'A classic slow-cooked tagine — exact accompaniments confirmed daily.',
    },
    officialPriceMad: null,
    samplePriceMad: 80,
    status: 'reported',
    orderable: true,
    imageSrc: '/images/menu/beef-and-prune-tagine.webp',
    expectedPath: '/images/menu/beef-and-prune-tagine.webp',
    emblem: 'meat-tagine',
    tone: 'espresso',
    featured: true,
    attribution: 'Illustration',
  },
  {
    id: 'couscous',
    category: 'traditional',
    name: {
      fr: 'Couscous marocain',
      ar: 'الكسكس المغربي',
      en: 'Moroccan Couscous',
    },
    description: null,
    sampleDescription: {
      fr: 'Plat de partage traditionnel — disponibilité selon les jours de service.',
      ar: 'طبق تقليدي للمشاركة — يُؤكَّد توفره حسب أيام الخدمة.',
      en: 'Traditional shared dish — availability confirmed according to the day.',
    },
    officialPriceMad: null,
    samplePriceMad: 70,
    status: 'reported',
    orderable: true,
    imageSrc: '/images/menu/moroccan-couscous.webp',
    expectedPath: '/images/menu/moroccan-couscous.webp',
    emblem: 'couscous',
    tone: 'olive',
    featured: true,
    attribution: 'Illustration',
  },
  {
    id: 'pastilla',
    category: 'traditional',
    name: {
      fr: 'Pastilla marocaine',
      ar: 'البسطيلة المغربية',
      en: 'Moroccan Pastilla',
    },
    description: null,
    sampleDescription: {
      fr: 'Feuilleté traditionnel doré — garniture du jour à confirmer auprès de la salle.',
      ar: 'فطيرة تقليدية مقرمشة — الحشوة المتوفرة تُؤكَّد عند الطلب.',
      en: 'Crisp traditional pastry — daily filling confirmed directly with the house.',
    },
    officialPriceMad: null,
    samplePriceMad: 75,
    status: 'reported',
    orderable: true,
    imageSrc: '/images/menu/moroccan-pastilla.webp',
    expectedPath: '/images/menu/moroccan-pastilla.webp',
    emblem: 'pastilla',
    tone: 'sand',
    featured: true,
    attribution: 'Illustration',
  },
  {
    id: 'zaalouk',
    category: 'salads',
    name: {
      fr: 'Zaalouk',
      ar: 'زعلوك',
      en: 'Zaalouk',
    },
    description: null,
    sampleDescription: {
      fr: 'Entrée servie en début de repas — assiette et portion à confirmer.',
      ar: 'مقبّلة مغربية تُقدَّم في بداية الوجبة.',
      en: 'Classic starter served at the opening of the meal.',
    },
    officialPriceMad: null,
    samplePriceMad: 25,
    status: 'reported',
    orderable: true,
    imageSrc: '/images/menu/zaalouk.webp',
    expectedPath: '/images/menu/zaalouk.webp',
    emblem: 'zaalouk',
    tone: 'olive',
    attribution: 'Illustration',
  },
  {
    id: 'homemade-bread',
    category: 'salads',
    name: {
      fr: 'Pain marocain maison',
      ar: 'خبز مغربي منزلي',
      en: 'Homemade Moroccan Bread',
    },
    description: null,
    sampleDescription: {
      fr: 'Pain rond traditionnel servi en accompagnement des tajines et salades.',
      ar: 'خبز دائري تقليدي يُقدَّم مع الطواجن والسلطات.',
      en: 'Traditional round bread served alongside tagines and starters.',
    },
    officialPriceMad: null,
    samplePriceMad: 10,
    status: 'reported',
    orderable: true,
    imageSrc: '/images/menu/homemade-moroccan-bread.webp',
    expectedPath: '/images/menu/homemade-moroccan-bread.webp',
    emblem: 'bread',
    tone: 'sand',
    attribution: 'Illustration',
  },
  {
    id: 'desserts-placeholder',
    category: 'desserts',
    name: {
      fr: 'Desserts du jour',
      ar: 'حلويات اليوم',
      en: 'Desserts of the Day',
    },
    description: {
      fr: 'La sélection sucrée est communiquée directement sur place ou par téléphone selon le jour.',
      ar: 'تُقدَّم قائمة الحلويات المتوفرة حسب اليوم عند التواصل أو في المطعم.',
      en: 'Available sweets change by day — ask in the dining room or by phone.',
    },
    officialPriceMad: null,
    samplePriceMad: null,
    status: 'placeholder',
    orderable: false,
    imageSrc: null,
    expectedPath: '/images/menu/moroccan-desserts.webp',
    emblem: 'desserts',
    tone: 'terracotta',
  },
  {
    id: 'mint-tea',
    category: 'drinks',
    name: {
      fr: 'Thé à la menthe',
      ar: 'الشاي بالنعناع',
      en: 'Moroccan Mint Tea',
    },
    description: null,
    sampleDescription: {
      fr: 'Servi chaud en théière traditionnelle — verre individuel ou théière.',
      ar: 'يُقدَّم ساخناً في البراد المغربي التقليدي.',
      en: 'Poured hot from a traditional pot — by the glass or pot.',
    },
    officialPriceMad: null,
    samplePriceMad: 15,
    status: 'reported',
    orderable: true,
    imageSrc: '/images/menu/moroccan-mint-tea.webp',
    expectedPath: '/images/menu/moroccan-mint-tea.webp',
    emblem: 'mint-tea',
    tone: 'olive',
    attribution: 'Illustration',
  },
  {
    id: 'orange-juice',
    category: 'drinks',
    name: {
      fr: 'Jus d’orange frais',
      ar: 'عصير البرتقال الطازج',
      en: 'Fresh Orange Juice',
    },
    description: null,
    sampleDescription: {
      fr: 'Oranges pressées minute, servi frais au verre.',
      ar: 'برتقال معصور طازج يُقدَّم بارداً.',
      en: 'Freshly pressed to order, served chilled by the glass.',
    },
    officialPriceMad: null,
    samplePriceMad: 20,
    status: 'reported',
    orderable: true,
    imageSrc: '/images/menu/fresh-orange-juice.webp',
    expectedPath: '/images/menu/fresh-orange-juice.webp',
    emblem: 'orange-juice',
    tone: 'terracotta',
    attribution: 'Illustration',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-chicken-tagine',
    category: 'dishes',
    title: {
      fr: 'Tajine au poulet',
      ar: 'طاجين الدجاج',
      en: 'Chicken Tagine',
    },
    caption: {
      fr: 'Présentation illustrative en terre cuite.',
      ar: 'صورة توضيحية لتقديم الطاجين الفخاري.',
      en: 'Illustrative presentation in clay cookware.',
    },
    imageSrc: '/images/menu/chicken-tagine.webp',
    expectedPath: '/images/menu/chicken-tagine.webp',
    emblem: 'chicken-tagine',
    aspect: 'landscape',
    tone: 'terracotta',
    attribution: 'Illustration',
  },
  {
    id: 'gallery-meat-tagine',
    category: 'dishes',
    title: {
      fr: 'Tajine de bœuf aux pruneaux',
      ar: 'طاجين اللحم بالبرقوق',
      en: 'Beef and Prune Tagine',
    },
    caption: {
      fr: 'Présentation illustrative d’un classique sucré-salé.',
      ar: 'صورة توضيحية لطبق اللحم بالبرقوق.',
      en: 'Illustrative presentation of the classic savory-sweet tagine.',
    },
    imageSrc: '/images/menu/beef-and-prune-tagine.webp',
    expectedPath: '/images/menu/beef-and-prune-tagine.webp',
    emblem: 'meat-tagine',
    aspect: 'landscape',
    tone: 'espresso',
    attribution: 'Illustration',
  },
  {
    id: 'gallery-couscous',
    category: 'dishes',
    title: {
      fr: 'Couscous marocain',
      ar: 'الكسكس المغربي',
      en: 'Moroccan Couscous',
    },
    caption: {
      fr: 'Présentation illustrative de la semoule et des légumes.',
      ar: 'صورة توضيحية للكسكس المغربي.',
      en: 'Illustrative presentation of traditional couscous.',
    },
    imageSrc: '/images/menu/moroccan-couscous.webp',
    expectedPath: '/images/menu/moroccan-couscous.webp',
    emblem: 'couscous',
    aspect: 'landscape',
    tone: 'olive',
    attribution: 'Illustration',
  },
  {
    id: 'gallery-pastilla',
    category: 'dishes',
    title: {
      fr: 'Pastilla marocaine',
      ar: 'البسطيلة المغربية',
      en: 'Moroccan Pastilla',
    },
    caption: {
      fr: 'Présentation illustrative du feuilleté doré.',
      ar: 'صورة توضيحية للبسطيلة المغربية.',
      en: 'Illustrative presentation of crisp pastilla pastry.',
    },
    imageSrc: '/images/menu/moroccan-pastilla.webp',
    expectedPath: '/images/menu/moroccan-pastilla.webp',
    emblem: 'pastilla',
    aspect: 'landscape',
    tone: 'sand',
    attribution: 'Illustration',
  },
  {
    id: 'gallery-bread',
    category: 'dishes',
    title: {
      fr: 'Pain marocain maison',
      ar: 'الخبز المغربي المنزلي',
      en: 'Homemade Moroccan Bread',
    },
    caption: {
      fr: 'Présentation illustrative du pain rond à la semoule et huile d’olive.',
      ar: 'صورة توضيحية للخبز المغربي مع زيت الزيتون.',
      en: 'Illustrative presentation of semolina flatbread and olive oil.',
    },
    imageSrc: '/images/menu/homemade-moroccan-bread.webp',
    expectedPath: '/images/menu/homemade-moroccan-bread.webp',
    emblem: 'bread',
    aspect: 'landscape',
    tone: 'sand',
    attribution: 'Illustration',
  },
  {
    id: 'gallery-zaalouk',
    category: 'dishes',
    title: {
      fr: 'Zaalouk',
      ar: 'زعلوك',
      en: 'Zaalouk',
    },
    caption: {
      fr: 'Présentation illustrative d’une entrée marocaine.',
      ar: 'صورة توضيحية لمقبّلة زعلوك.',
      en: 'Illustrative presentation of Moroccan zaalouk.',
    },
    imageSrc: '/images/menu/zaalouk.webp',
    expectedPath: '/images/menu/zaalouk.webp',
    emblem: 'zaalouk',
    aspect: 'landscape',
    tone: 'olive',
    attribution: 'Illustration',
  },
  {
    id: 'gallery-orange-juice',
    category: 'hospitality',
    title: {
      fr: 'Jus d’orange frais',
      ar: 'عصير البرتقال الطازج',
      en: 'Fresh Orange Juice',
    },
    caption: {
      fr: 'Présentation illustrative d’un verre pressé minute.',
      ar: 'صورة توضيحية لعصير البرتقال الطازج.',
      en: 'Illustrative presentation of freshly squeezed juice.',
    },
    imageSrc: '/images/menu/fresh-orange-juice.webp',
    expectedPath: '/images/menu/fresh-orange-juice.webp',
    emblem: 'orange-juice',
    aspect: 'landscape',
    tone: 'terracotta',
    attribution: 'Illustration',
  },
  {
    id: 'hospitality',
    category: 'hospitality',
    title: {
      fr: 'Le service du thé à la menthe',
      ar: 'تقديم الشاي بالنعناع',
      en: 'Mint Tea Service',
    },
    caption: {
      fr: 'Présentation illustrative du rituel d’accueil autour du thé.',
      ar: 'صورة توضيحية لتقديم الشاي المغربي بالنعناع.',
      en: 'Illustrative presentation of Moroccan mint tea hospitality.',
    },
    imageSrc: '/images/menu/moroccan-mint-tea.webp',
    expectedPath: '/images/menu/moroccan-mint-tea.webp',
    emblem: 'hospitality',
    aspect: 'wide',
    tone: 'terracotta',
    attribution: 'Illustration',
  },
];
