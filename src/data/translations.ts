import type {
  GalleryCategoryId,
  Language,
  MenuCategoryId,
  PageRoute,
} from '../types';

export interface Translations {
  seo: Record<PageRoute, { title: string; description: string }>;
  nav: Record<PageRoute, string>;
  menuOpenLabel: string;
  menuCloseLabel: string;
  skipToContent: string;
  common: {
    discoverMenu: string;
    findUs: string;
    viewGallery: string;
    learnMore: string;
    contactUs: string;
    directions: string;
    openInMaps: string;
    callUs: string;
    emailUs: string;
    whatsapp: string;
    viewRealPhotos: string;
    close: string;
    previous: string;
    next: string;
    pendingPhotoLabel: string;
    unconfirmedNotice: string;
    reportedDishNote: string;
    priceToConfirm: string;
    descriptionToConfirm: string;
    officialPhotoSources: string;
    allRightsReserved: string;
  };
  home: {
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroLocation: string;
    heroPhotoNote: string;
    factsCuisineLabel: string;
    factsCuisineValue: string;
    factsSettingLabel: string;
    factsSettingValue: string;
    factsPriceLabel: string;
    factsPriceValue: string;
    factsPriceNote: string;
    factsAreaLabel: string;
    factsAreaValue: string;
    featuredEyebrow: string;
    featuredTitle: string;
    featuredIntro: string;
    seeFullMenu: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutBody: string;
    aboutSecondary: string;
    galleryEyebrow: string;
    galleryTitle: string;
    galleryIntro: string;
    locationEyebrow: string;
    locationTitle: string;
    locationIntro: string;
    hoursTitle: string;
    hoursPendingNote: string;
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimerNote: string;
    categories: Record<MenuCategoryId, string>;
    emptyMessage: string;
    inquiryTitle: string;
    inquiryBody: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillarsTitle: string;
    pillars: {
      number: string;
      title: string;
      body: string;
    }[];
    medinaTitle: string;
    medinaBody: string;
    profileTitle: string;
    profileRows: {
      label: string;
      value: string;
      note?: string;
    }[];
    closingNoteTitle: string;
    closingNoteBody: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    integrityNote: string;
    categories: Record<GalleryCategoryId, string>;
    sourceSectionTitle: string;
    sourceSectionBody: string;
    openLightboxHint: string;
    lightboxPendingNote: string;
    counterLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    whatsappUnconfirmedTag: string;
    hoursLabel: string;
    hoursDisclaimer: string;
    priceEstimateLabel: string;
    priceEstimateValue: string;
    priceEstimateDisclaimer: string;
    mapTitle: string;
    mapCaption: string;
    socialTitle: string;
    socialPendingNote: string;
  };
  whatsappModal: {
    title: string;
    body: string;
    prefilledMessage: string;
    openWhatsapp: string;
    callInstead: string;
    emailInstead: string;
  };
  cart: {
    openCart: string;
    title: string;
    emptyTitle: string;
    emptyBody: string;
    browseMenu: string;
    addToCart: string;
    addedToast: string;
    viewCart: string;
    samplePriceBadge: string;
    unitPrice: string;
    quantity: string;
    subtotal: string;
    total: string;
    increaseQty: string;
    decreaseQty: string;
    removeItem: string;
    emptyCart: string;
    emptyConfirm: string;
    cancel: string;
    proceedToConfirm: string;
    backToCart: string;
    whatsappNotice: string;
    checkoutTitle: string;
    summaryTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    nameRequired: string;
    orderTypeLabel: string;
    takeaway: string;
    delivery: string;
    addressLabel: string;
    addressPlaceholder: string;
    addressRequired: string;
    notesLabel: string;
    notesPlaceholder: string;
    messagePreviewTitle: string;
    confirmButton: string;
    copyOrder: string;
    copiedOrder: string;
    priceGateTitle: string;
    priceGateBody: string;
    testDraftButton: string;
    redirectNotice: string;
    openAgain: string;
    clearAfterOrder: string;
    orderHeader: string;
    draftTag: string;
    msgCustomer: string;
    msgType: string;
    msgAddress: string;
    msgDetails: string;
    msgTotal: string;
    msgNotes: string;
    msgNone: string;
    msgClosing: string;
    notOrderable: string;
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    contactTitle: string;
    referencesTitle: string;
    referencesNote: string;
    photoNote: string;
    viewOnMaps: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  fr: {
    seo: {
      home: {
        title: 'YA HALA — Cuisine marocaine à Meknès',
        description:
          'Restaurant familial de cuisine marocaine au 10 Sidi Amar Bouaouada Sebaghine, dans la Médina de Meknès.',
      },
      menu: {
        title: 'La carte — YA HALA Meknès',
        description:
          'Tajines, couscous, pastilla, zaalouk, pain maison, thé à la menthe et jus d’orange frais chez YA HALA à Meknès.',
      },
      about: {
        title: 'La maison — YA HALA Meknès',
        description:
          'Une table familiale au cœur du quartier de Sebaghine, dans la Médina de Meknès.',
      },
      gallery: {
        title: 'Galerie — YA HALA Meknès',
        description:
          'Vues du restaurant sur Google Maps et présentations culinaires de YA HALA à Meknès.',
      },
      contact: {
        title: 'Accès & Contact — YA HALA Meknès',
        description:
          '10 Sidi Amar Bouaouada Sebaghine, 50030 Meknès. Téléphone, e-mail, itinéraire Google Maps et horaires indicatifs.',
      },
    },
    nav: {
      home: 'Accueil',
      menu: 'Carte',
      about: 'La maison',
      gallery: 'Galerie',
      contact: 'Contact',
    },
    menuOpenLabel: 'Ouvrir la navigation',
    menuCloseLabel: 'Fermer la navigation',
    skipToContent: 'Aller au contenu',
    common: {
      discoverMenu: 'Voir la carte',
      findUs: 'Nous trouver',
      viewGallery: 'Galerie',
      learnMore: 'La maison',
      contactUs: 'Contact',
      directions: 'Itinéraire',
      openInMaps: 'Voir sur Google Maps',
      callUs: 'Appeler',
      emailUs: 'Écrire',
      whatsapp: 'WhatsApp',
      viewRealPhotos: 'Consulter',
      close: 'Fermer',
      previous: 'Précédent',
      next: 'Suivant',
      pendingPhotoLabel: 'Visible sur Google Maps',
      unconfirmedNotice: 'À confirmer',
      reportedDishNote: 'Selon disponibilité',
      priceToConfirm: 'Sur place',
      descriptionToConfirm: 'Détails communiqués sur place.',
      officialPhotoSources: 'Photos de visiteurs',
      allRightsReserved: 'Tous droits réservés.',
    },
    home: {
      eyebrow: 'Médina de Meknès · Sebaghine',
      heroTitle: 'Une table familiale dans le quartier de Sebaghine',
      heroSubtitle:
        'Cuisine marocaine de tous les jours, servie sans hâte au 10 Sidi Amar Bouaouada Sebaghine, à deux pas des ruelles de la Médina de Meknès.',
      heroLocation: '10 Sidi Amar Bouaouada Sebaghine, 50030 Meknès',
      heroPhotoNote: 'Visuel d’ambiance illustratif.',
      factsCuisineLabel: 'Cuisine',
      factsCuisineValue: 'Marocaine maison',
      factsSettingLabel: 'Adresse',
      factsSettingValue: 'Table familiale',
      factsPriceLabel: 'Budget indicatif',
      factsPriceValue: '50–100 MAD',
      factsPriceNote: 'Par personne, à confirmer',
      factsAreaLabel: 'Quartier',
      factsAreaValue: 'Sebaghine, Meknès',
      featuredEyebrow: 'À la table',
      featuredTitle: 'Quelques assiettes de la maison',
      featuredIntro:
        'Les plats les plus cités par les habitués et les voyageurs. La carte du jour et les tarifs exacts sont confirmés directement auprès du restaurant.',
      seeFullMenu: 'Toute la carte',
      aboutEyebrow: 'La maison',
      aboutTitle: 'Prendre place, partager le pain, verser le thé',
      aboutBody:
        'À Meknès, le repas ne se presse pas. Chez YA HALA, on vient pour un tajine chaud, un couscous ou simplement un verre de thé à la menthe à l’écart de l’agitation des souks.',
      aboutSecondary:
        'Pas de mise en scène superflue : une cuisine simple, un accueil familial et une adresse facile à retrouver à Sebaghine.',
      galleryEyebrow: 'La table en images',
      galleryTitle: 'Plats & boissons de la tradition',
      galleryIntro:
        'Un aperçu visuel des grands classiques marocains et des boissons servis au fil de la journée.',
      locationEyebrow: 'Accès',
      locationTitle: 'Trouver YA HALA à Meknès',
      locationIntro:
        'Au cœur de la Médina, accessible à pied depuis les principaux axes de Sebaghine. Appelez pour vérifier les horaires avant votre passage.',
      hoursTitle: 'Horaires indicatifs',
      hoursPendingNote:
        'Ces horaires varient selon les guides en ligne ; un appel reste le moyen le plus sûr de les confirmer.',
    },
    menu: {
      eyebrow: 'La carte',
      title: 'Plats & boissons',
      subtitle:
        'Tajines mijotés, classiques de table, entrées, pain maison et boissons servies tout au long de la journée.',
      disclaimerNote:
        'Carte indicative basée sur les plats habituellement servis. Les tarifs affichés sont à confirmer directement auprès de YA HALA.',
      categories: {
        all: 'Tout',
        tagines: 'Tajines',
        traditional: 'Traditionnels',
        salads: 'Entrées & pain',
        desserts: 'Desserts',
        drinks: 'Boissons',
      },
      emptyMessage: 'Aucun plat dans cette catégorie pour le moment.',
      inquiryTitle: 'Vérifier la disponibilité du jour',
      inquiryBody:
        'Certains plats comme le couscous ou les desserts varient selon les jours. Contactez la maison par téléphone ou e-mail pour connaître la carte exacte.',
    },
    about: {
      eyebrow: 'La maison',
      title: 'YA HALA, Médina de Meknès',
      subtitle:
        'Un restaurant familial ancré dans la simplicité de la table marocaine.',
      pillarsTitle: 'Notre manière de recevoir',
      pillars: [
        {
          number: '01',
          title: 'Les classiques, tout simplement',
          body: 'Tajines au poulet ou au bœuf, couscous, pastilla, zaalouk et pain rond servi chaud : l’essentiel de la cuisine marocaine quotidienne.',
        },
        {
          number: '02',
          title: 'Un accueil familial',
          body: 'Que l’on vienne du quartier ou de passage à Meknès, chacun prend place au même rythme, autour d’une table calme et généreuse.',
        },
        {
          number: '03',
          title: 'L’ancrage de Sebaghine',
          body: 'Installé au 10 Sidi Amar Bouaouada Sebaghine, le restaurant fait partie de la vie paisible et vivante de la Médina.',
        },
      ],
      medinaTitle: 'À l’écart du tumulte, au cœur de la Médina',
      medinaBody:
        'Entre deux visites à Meknès, YA HALA offre une halte sans façon : de la terre cuite chaude sur la table, un verre de jus d’orange pressé ou un thé à la menthe préparé à la demande.',
      profileTitle: 'Repères pratiques',
      profileRows: [
        { label: 'Maison', value: 'YA HALA' },
        { label: 'Quartier', value: 'Sebaghine, Médina de Meknès' },
        {
          label: 'Adresse',
          value: '10 Sidi Amar Bouaouada Sebaghine, 50030 Meknès, Maroc',
        },
        { label: 'Cuisine', value: 'Marocaine traditionnelle' },
        { label: 'Esprit', value: 'Restaurant familial' },
        {
          label: 'Budget',
          value: '50–100 MAD par personne',
          note: 'Estimation indicative, à confirmer sur place',
        },
      ],
      closingNoteTitle: 'Une adresse avant tout directe',
      closingNoteBody:
        'Les horaires, la carte du jour et les tarifs exacts sont confirmés directement par la maison. N’hésitez pas à appeler avant votre venue.',
    },
    gallery: {
      eyebrow: 'Galerie',
      title: 'Assiettes & boissons',
      subtitle:
        'Sélection visuelle autour des plats marocains et des boissons de la maison.',
      integrityNote:
        'Les visuels présentés ci-dessous sont des illustrations culinaires. Les photos réelles des visiteurs restent consultables sur les plateformes ci-dessous.',
      categories: {
        all: 'Tout',
        dishes: 'Plats',
        interior: 'Salle & décor',
        exterior: 'Entrée',
        hospitality: 'Boissons & thé',
      },
      sourceSectionTitle: 'Albums des visiteurs',
      sourceSectionBody:
        'Pour parcourir davantage de photos prises chez YA HALA à Meknès par les voyageurs et habitués :',
      openLightboxHint: 'Agrandir',
      lightboxPendingNote:
        'Ouvrez le lien ci-contre pour voir la photographie réelle de cet espace sur Google Maps.',
      counterLabel: '/',
    },
    contact: {
      eyebrow: 'Accès & Contact',
      title: 'Venir nous voir',
      subtitle:
        'Toutes les informations utiles pour rejoindre Sebaghine, appeler le restaurant ou préparer une commande.',
      addressLabel: 'Adresse',
      phoneLabel: 'Téléphone',
      emailLabel: 'E-mail',
      whatsappLabel: 'Écrire sur WhatsApp',
      whatsappUnconfirmedTag: 'Disponibilité WhatsApp à confirmer sur ce numéro',
      hoursLabel: 'Horaires indicatifs',
      hoursDisclaimer:
        'Les horaires pouvant varier selon les jours, merci de confirmer par téléphone.',
      priceEstimateLabel: 'Budget indicatif',
      priceEstimateValue: '50–100 MAD / personne',
      priceEstimateDisclaimer: 'Fourchette estimée, non contractuelle.',
      mapTitle: 'Plan Google Maps — YA HALA Meknès',
      mapCaption:
        '10 Sidi Amar Bouaouada Sebaghine, 50030 Meknès, Maroc.',
      socialTitle: 'Réseaux',
      socialPendingNote: 'Présence en ligne à confirmer par la maison.',
    },
    whatsappModal: {
      title: 'Contacter YA HALA',
      body: 'Le numéro +212 649-988816 est celui du restaurant. Sa présence sur WhatsApp n’ayant pas encore été confirmée, vous pouvez ouvrir la messagerie ou appeler directement.',
      prefilledMessage:
        'Bonjour YA HALA, je souhaiterais vérifier vos horaires d’ouverture et les plats disponibles aujourd’hui.',
      openWhatsapp: 'Ouvrir WhatsApp',
      callInstead: 'Appeler',
      emailInstead: 'Envoyer un e-mail',
    },
    cart: {
      openCart: 'Panier',
      title: 'Votre sélection',
      emptyTitle: 'Votre panier est vide',
      emptyBody:
        'Choisissez des plats sur la carte pour préparer votre message de commande.',
      browseMenu: 'Voir la carte',
      addToCart: 'Ajouter',
      addedToast: 'ajouté',
      viewCart: 'Ouvrir',
      samplePriceBadge: 'Tarifs indicatifs à confirmer par la maison',
      unitPrice: 'Unité',
      quantity: 'Quantité',
      subtotal: 'Sous-total',
      total: 'Total indicatif',
      increaseQty: 'Augmenter',
      decreaseQty: 'Diminuer',
      removeItem: 'Retirer',
      emptyCart: 'Vider la sélection',
      emptyConfirm: 'Tout retirer',
      cancel: 'Annuler',
      proceedToConfirm: 'Préparer la commande WhatsApp',
      backToCart: 'Retour à la sélection',
      whatsappNotice:
        'La disponibilité et le montant exact sont confirmés par YA HALA lors de l’échange.',
      checkoutTitle: 'Envoyer via WhatsApp',
      summaryTitle: 'Récapitulatif',
      nameLabel: 'Votre nom',
      namePlaceholder: 'Ex. Amine Benali',
      nameRequired: 'Merci d’indiquer votre nom.',
      orderTypeLabel: 'Retrait',
      takeaway: 'À emporter',
      delivery: 'Livraison',
      addressLabel: 'Adresse à Meknès',
      addressPlaceholder: 'Quartier, rue, repère',
      addressRequired: 'Merci d’indiquer une adresse de livraison.',
      notesLabel: 'Précisions (facultatif)',
      notesPlaceholder: 'Heure souhaitée, allergies, demande particulière…',
      messagePreviewTitle: 'Message préparé',
      confirmButton: 'Envoyer la commande via WhatsApp',
      copyOrder: 'Copier le message',
      copiedOrder: 'Copié',
      priceGateTitle: 'Confirmation tarifaire en attente',
      priceGateBody:
        'Les prix affichés sont indicatifs. Vous pouvez préparer un brouillon WhatsApp ou copier la liste pour confirmer le montant exact par téléphone ou message.',
      testDraftButton: 'Ouvrir un brouillon WhatsApp',
      redirectNotice:
        'WhatsApp s’ouvre avec votre message pré-rempli : il vous suffit de vérifier puis d’envoyer.',
      openAgain: 'Rouvrir WhatsApp',
      clearAfterOrder: 'Vider le panier',
      orderHeader: 'YA HALA — Commande',
      draftTag: '[À confirmer — tarifs indicatifs]',
      msgCustomer: 'Nom',
      msgType: 'Mode',
      msgAddress: 'Adresse',
      msgDetails: 'Détail',
      msgTotal: 'Total indicatif',
      msgNotes: 'Remarque',
      msgNone: 'Aucune',
      msgClosing:
        'Merci de me confirmer la disponibilité et le montant exact.',
      notOrderable: 'Disponible selon le jour — demander sur place',
    },
    footer: {
      tagline: 'Cuisine marocaine familiale au cœur de Sebaghine, Meknès.',
      navigationTitle: 'Pages',
      contactTitle: 'Adresse & contact',
      referencesTitle: 'Photos des visiteurs',
      referencesNote: 'Albums publics de YA HALA à Meknès.',
      photoNote:
        'Les visuels d’assiettes sont présentés à titre illustratif.',
      viewOnMaps: 'Localisation Google Maps',
    },
  },

  ar: {
    seo: {
      home: {
        title: 'يا هلا — مطعم مغربي في مكناس',
        description:
          'مطعم عائلي للمأكولات المغربية التقليدية في 10 سيدي عمار بوعوادة الصباغين، المدينة القديمة لمكناس.',
      },
      menu: {
        title: 'المائدة — يا هلا مكناس',
        description:
          'طواجن، كسكس، بسطيلة، زعلوك، خبز منزلي، شاي بالنعناع وعصير برتقال طازج في مطعم يا هلا بمكناس.',
      },
      about: {
        title: 'الدار — يا هلا مكناس',
        description:
          'مائدة عائلية هادئة في قلب حي الصباغين داخل المدينة القديمة لمكناس.',
      },
      gallery: {
        title: 'الصور — يا هلا مكناس',
        description:
          'صور حقيقية لمكان يا هلا على خرائط Google ونماذج توضيحية لأطباق المائدة المغربية.',
      },
      contact: {
        title: 'العنوان والتواصل — يا هلا مكناس',
        description:
          '10 سيدي عمار بوعوادة الصباغين، 50030 مكناس. الهاتف، البريد الإلكتروني، خريطة الوصول وأوقات العمل التقديرية.',
      },
    },
    nav: {
      home: 'الرئيسية',
      menu: 'المائدة',
      about: 'عن يا هلا',
      gallery: 'الصور',
      contact: 'تواصل معنا',
    },
    menuOpenLabel: 'فتح القائمة',
    menuCloseLabel: 'إغلاق القائمة',
    skipToContent: 'الانتقال إلى المحتوى',
    common: {
      discoverMenu: 'تصفح المائدة',
      findUs: 'موقعنا',
      viewGallery: 'الصور',
      learnMore: 'عن يا هلا',
      contactUs: 'تواصل معنا',
      directions: 'الاتجاهات',
      openInMaps: 'عرض على خرائط Google',
      callUs: 'اتصال',
      emailUs: 'بريد إلكتروني',
      whatsapp: 'واتساب',
      viewRealPhotos: 'مشاهدة',
      close: 'إغلاق',
      previous: 'السابق',
      next: 'التالي',
      pendingPhotoLabel: 'متوفر على خرائط Google',
      unconfirmedNotice: 'للتأكيد',
      reportedDishNote: 'حسب توفر اليوم',
      priceToConfirm: 'عند الطلب',
      descriptionToConfirm: 'تُؤكَّد التفاصيل مباشرة في المطعم.',
      officialPhotoSources: 'صور الزوار',
      allRightsReserved: 'جميع الحقوق محفوظة.',
    },
    home: {
      eyebrow: 'المدينة القديمة لمكناس · الصباغين',
      heroTitle: 'مائدة عائلية في قلب حي الصباغين',
      heroSubtitle:
        'مطبخ مغربي بسيط وأصيل يُقدَّم على مهل في 10 سيدي عمار بوعوادة الصباغين، داخل أزقة المدينة القديمة لمكناس.',
      heroLocation: '10 سيدي عمار بوعوادة الصباغين، 50030 مكناس',
      heroPhotoNote: 'صورة توضيحية للأجواء المغربية.',
      factsCuisineLabel: 'المطبخ',
      factsCuisineValue: 'مغربي منزلي',
      factsSettingLabel: 'الطابع',
      factsSettingValue: 'مطعم عائلي',
      factsPriceLabel: 'الميزانية التقديرية',
      factsPriceValue: '50–100 درهم',
      factsPriceNote: 'للشخص، يُؤكَّد عند الزيارة',
      factsAreaLabel: 'الحي',
      factsAreaValue: 'الصباغين، مكناس',
      featuredEyebrow: 'من المائدة',
      featuredTitle: 'أطباق مغربية يطلبها الزوار',
      featuredIntro:
        'اختيارات مألوفة من المطبخ المغربي التقليدي. تُؤكَّد قائمة اليوم والأثمنة النهائية مباشرة مع المطعم.',
      seeFullMenu: 'كامل المائدة',
      aboutEyebrow: 'عن يا هلا',
      aboutTitle: 'خبز دافئ، طاجين على النار، وكأس شاي بالنعناع',
      aboutBody:
        'في مكناس، للوجبة وقتها وهدوؤها. في يا هلا يجتمع الأهل والزوار حول أطباق مطبوخة بعناية، بعيداً عن صخب الأسواق القريبة.',
      aboutSecondary:
        'لا تكلّف ولا زخرفة زائدة: حسن استقبال، مائدة بسيطة، وعنوان واضح في حي الصباغين.',
      galleryEyebrow: 'المائدة بالصور',
      galleryTitle: 'الأطباق والمشروبات التقليدية',
      galleryIntro:
        'لمحة بصرية عن أبرز الأطباق المغربية والمشروبات المقدَّمة طوال اليوم.',
      locationEyebrow: 'الوصول',
      locationTitle: 'زيارة مطعم يا هلا بمكناس',
      locationIntro:
        'داخل المدينة القديمة بحي الصباغين. يُفضَّل الاتصال قبل المجيء للتأكد من أوقات العمل والأطباق المتوفرة.',
      hoursTitle: 'أوقات عمل تقديرية',
      hoursPendingNote:
        'قد تختلف الأوقات بين المنصات الرقمية؛ الاتصال الهاتفي يبقى الأدق للتأكيد.',
    },
    menu: {
      eyebrow: 'المائدة',
      title: 'الأطباق والمشروبات',
      subtitle:
        'طواجن، أطباق تقليدية، مقبّلات، خبز مغربي منزلي ومشروبات تُحضَّر طازجة.',
      disclaimerNote:
        'القائمة والأثمنة المعروضة تقديرية إلى حين تأكيدها مباشرة مع مطعم يا هلا.',
      categories: {
        all: 'الكل',
        tagines: 'الطواجن',
        traditional: 'أطباق تقليدية',
        salads: 'المقبّلات والخبز',
        desserts: 'الحلويات',
        drinks: 'المشروبات',
      },
      emptyMessage: 'لا توجد أطباق في هذه الفئة حالياً.',
      inquiryTitle: 'اسأل عن أطباق اليوم',
      inquiryBody:
        'قد يتغير توفر بعض الأطباق مثل الكسكس والحلويات من يوم لآخر. تواصل معنا هاتفياً أو عبر البريد الإلكتروني.',
    },
    about: {
      eyebrow: 'عن يا هلا',
      title: 'يا هلا، المدينة القديمة لمكناس',
      subtitle: 'مطعم عائلي يقدّم المائدة المغربية ببساطتها المعتادة.',
      pillarsTitle: 'روح الاستقبال',
      pillars: [
        {
          number: '01',
          title: 'الأطباق الكلاسيكية بلا زيادة',
          body: 'طاجين الدجاج واللحم، الكسكس، البسطيلة، زعلوك والخبز الساخن: أساسيات المطبخ المغربي اليومي.',
        },
        {
          number: '02',
          title: 'استقبال عائلي هادئ',
          body: 'سواء كنت من أبناء مكناس أو عابراً بها، تجد نفس الترحيب البسيط ومائدة مريحة للجلوس على مهل.',
        },
        {
          number: '03',
          title: 'في قلب حي الصباغين',
          body: 'يقع العنوان في 10 سيدي عمار بوعوادة الصباغين وسط النسيج العتيق للمدينة.',
        },
      ],
      medinaTitle: 'وقفة دافئة وسط المدينة العتيقة',
      medinaBody:
        'بين جولاتك في مكناس، يوفّر يا هلا استراحة صادقة حول طاجين ساخن أو كأس عصير برتقال طازج أو براد شاي بالنعناع.',
      profileTitle: 'معلومات أساسية',
      profileRows: [
        { label: 'الاسم', value: 'يا هلا (YA HALA)' },
        { label: 'الحي', value: 'الصباغين، المدينة القديمة لمكناس' },
        {
          label: 'العنوان',
          value: '10 سيدي عمار بوعوادة الصباغين، 50030 مكناس، المغرب',
        },
        { label: 'المطبخ', value: 'مغربي تقليدي' },
        { label: 'الطابع', value: 'مطعم عائلي' },
        {
          label: 'الميزانية',
          value: '50–100 درهم للشخص',
          note: 'تقدير أولي يُؤكَّد في المطعم',
        },
      ],
      closingNoteTitle: 'تواصل مباشر مع المطعم',
      closingNoteBody:
        'تُؤكَّد الأوقات والأثمنة وأطباق اليوم مباشرة من طرف الدار. مرحباً باتصالك قبل الزيارة.',
    },
    gallery: {
      eyebrow: 'الصور',
      title: 'الأطباق والمشروبات',
      subtitle:
        'مختارات مصوّرة من المائدة المغربية والمشروبات التقليدية.',
      integrityNote:
        'الصور المعروضة أدناه صور توضيحية للأطباق، وتتوفر صور الزوار الحقيقية عبر المنصات المرجعية بالأسفل.',
      categories: {
        all: 'الكل',
        dishes: 'الأطباق',
        interior: 'القاعة والزخرفة',
        exterior: 'المدخل',
        hospitality: 'الشاي والمشروبات',
      },
      sourceSectionTitle: 'ألبومات الزوار',
      sourceSectionBody:
        'لمشاهدة مزيد من الصور التي التقطها زوار يا هلا في مكناس:',
      openLightboxHint: 'تكبير',
      lightboxPendingNote:
        'افتح الرابط لمشاهدة الصورة الحقيقية لهذا الفضاء على خرائط Google.',
      counterLabel: '/',
    },
    contact: {
      eyebrow: 'العنوان والتواصل',
      title: 'كيف تصل إلينا',
      subtitle:
        'العنوان الدقيق، الهاتف، البريد الإلكتروني، والخريطة المباشرة للوصول إلى حي الصباغين.',
      addressLabel: 'العنوان',
      phoneLabel: 'الهاتف',
      emailLabel: 'البريد الإلكتروني',
      whatsappLabel: 'مراسلة عبر واتساب',
      whatsappUnconfirmedTag: 'يرجى التأكد من تفعيل واتساب على هذا الرقم',
      hoursLabel: 'أوقات عمل تقديرية',
      hoursDisclaimer:
        'الأوقات غير مؤكدة رسمياً وقد تتغير، يُنصح بالاتصال المسبق.',
      priceEstimateLabel: 'الميزانية التقديرية',
      priceEstimateValue: '50–100 درهم / للشخص',
      priceEstimateDisclaimer: 'تقدير أولي غير ملزم.',
      mapTitle: 'خريطة Google — يا هلا مكناس',
      mapCaption:
        '10 سيدي عمار بوعوادة الصباغين، 50030 مكناس، المغرب.',
      socialTitle: 'الحسابات',
      socialPendingNote: 'الحسابات الرسمية قيد التأكيد من طرف المطعم.',
    },
    whatsappModal: {
      title: 'مراسلة يا هلا',
      body: 'الرقم +212 649-988816 هو رقم المطعم، ولم يُؤكَّد بعد تفعيله على واتساب. يمكنك فتح المحادثة أو الاتصال مباشرة.',
      prefilledMessage:
        'السلام عليكم مطعم يا هلا، أود التأكد من أوقات العمل والأطباق المتوفرة اليوم.',
      openWhatsapp: 'فتح واتساب',
      callInstead: 'اتصال مباشر',
      emailInstead: 'بريد إلكتروني',
    },
    cart: {
      openCart: 'السلة',
      title: 'اختياراتك',
      emptyTitle: 'السلة فارغة',
      emptyBody: 'أضف ما ترغب من المائدة لتجهيز رسالة الطلب.',
      browseMenu: 'تصفح المائدة',
      addToCart: 'إضافة',
      addedToast: 'أُضيف',
      viewCart: 'عرض',
      samplePriceBadge: 'أثمنة تقديرية تُؤكَّد مع المطعم',
      unitPrice: 'الثمن',
      quantity: 'الكمية',
      subtotal: 'المجموع الفرعي',
      total: 'المجموع التقديري',
      increaseQty: 'زيادة',
      decreaseQty: 'إنقاص',
      removeItem: 'حذف',
      emptyCart: 'إفراغ السلة',
      emptyConfirm: 'حذف الكل',
      cancel: 'إلغاء',
      proceedToConfirm: 'تجهيز الطلب عبر واتساب',
      backToCart: 'العودة للاختيارات',
      whatsappNotice:
        'يُؤكَّد التوفر والثمن النهائي مباشرة من طرف يا هلا عند الرد.',
      checkoutTitle: 'إرسال عبر واتساب',
      summaryTitle: 'ملخص الاختيارات',
      nameLabel: 'الاسم',
      namePlaceholder: 'مثال: أمين بنعلي',
      nameRequired: 'يرجى إدخال الاسم.',
      orderTypeLabel: 'الاستلام',
      takeaway: 'استلام من المطعم',
      delivery: 'توصيل',
      addressLabel: 'العنوان في مكناس',
      addressPlaceholder: 'الحي، الزنقة، علامة مميزة',
      addressRequired: 'يرجى إدخال عنوان التوصيل.',
      notesLabel: 'ملاحظات (اختياري)',
      notesPlaceholder: 'الوقت المفضل، حساسية، طلب خاص…',
      messagePreviewTitle: 'الرسالة الجاهزة',
      confirmButton: 'إرسال الطلب عبر واتساب',
      copyOrder: 'نسخ الرسالة',
      copiedOrder: 'تم النسخ',
      priceGateTitle: 'بانتظار تأكيد الأثمنة',
      priceGateBody:
        'الأثمنة الحالية تقديرية. يمكنك إرسال مسودة عبر واتساب أو نسخ الطلب لتأكيد المبلغ النهائي مع المطعم.',
      testDraftButton: 'فتح مسودة على واتساب',
      redirectNotice:
        'سيُفتح واتساب مع الرسالة الجاهزة؛ راجعها ثم اضغط إرسال.',
      openAgain: 'إعادة فتح واتساب',
      clearAfterOrder: 'إفراغ السلة',
      orderHeader: 'يا هلا — طلب جديد',
      draftTag: '[للتأكيد — أثمنة تقديرية]',
      msgCustomer: 'الاسم',
      msgType: 'نوع الطلب',
      msgAddress: 'العنوان',
      msgDetails: 'الأطباق',
      msgTotal: 'المجموع التقديري',
      msgNotes: 'ملاحظات',
      msgNone: 'لا توجد',
      msgClosing: 'يرجى تأكيد التوفر والمبلغ النهائي. شكراً لكم.',
      notOrderable: 'حسب توفر اليوم — اسأل في المطعم',
    },
    footer: {
      tagline: 'مطبخ مغربي عائلي في قلب حي الصباغين، مكناس.',
      navigationTitle: 'الصفحات',
      contactTitle: 'العنوان والتواصل',
      referencesTitle: 'صور الزوار',
      referencesNote: 'صفحات عامة تضم صوراً من مطعم يا هلا بمكناس.',
      photoNote:
        'صور الأطباق المعروضة هي صور توضيحية.',
      viewOnMaps: 'الموقع على خرائط Google',
    },
  },

  en: {
    seo: {
      home: {
        title: 'YA HALA — Moroccan Kitchen in Meknes',
        description:
          'A family-run Moroccan restaurant at 10 Sidi Amar Bouaouada Sebaghine, inside the Medina of Meknes.',
      },
      menu: {
        title: 'Menu — YA HALA Meknes',
        description:
          'Tagines, couscous, pastilla, zaalouk, homemade bread, mint tea, and fresh orange juice at YA HALA in Meknes.',
      },
      about: {
        title: 'The House — YA HALA Meknes',
        description:
          'A quiet family table in the Sebaghine quarter of the Medina of Meknes.',
      },
      gallery: {
        title: 'Gallery — YA HALA Meknes',
        description:
          'Real restaurant spaces on Google Maps alongside illustrative Moroccan dish photography.',
      },
      contact: {
        title: 'Contact & Directions — YA HALA Meknes',
        description:
          '10 Sidi Amar Bouaouada Sebaghine, 50030 Meknes. Phone, email, Google Maps directions, and indicative hours.',
      },
    },
    nav: {
      home: 'Home',
      menu: 'Menu',
      about: 'The House',
      gallery: 'Gallery',
      contact: 'Contact',
    },
    menuOpenLabel: 'Open navigation',
    menuCloseLabel: 'Close navigation',
    skipToContent: 'Skip to content',
    common: {
      discoverMenu: 'View the menu',
      findUs: 'Find us',
      viewGallery: 'Gallery',
      learnMore: 'The house',
      contactUs: 'Contact',
      directions: 'Directions',
      openInMaps: 'Open in Google Maps',
      callUs: 'Call',
      emailUs: 'Email',
      whatsapp: 'WhatsApp',
      viewRealPhotos: 'Browse',
      close: 'Close',
      previous: 'Previous',
      next: 'Next',
      pendingPhotoLabel: 'Viewable on Google Maps',
      unconfirmedNotice: 'To confirm',
      reportedDishNote: 'Subject to daily availability',
      priceToConfirm: 'Ask in house',
      descriptionToConfirm: 'Details available at the restaurant.',
      officialPhotoSources: 'Visitor photos',
      allRightsReserved: 'All rights reserved.',
    },
    home: {
      eyebrow: 'Medina of Meknes · Sebaghine',
      heroTitle: 'A family table on Sebaghine',
      heroSubtitle:
        'Everyday Moroccan cooking served without rush at 10 Sidi Amar Bouaouada Sebaghine, inside the old Medina of Meknes.',
      heroLocation: '10 Sidi Amar Bouaouada Sebaghine, 50030 Meknes',
      heroPhotoNote: 'Illustrative table scene.',
      factsCuisineLabel: 'Kitchen',
      factsCuisineValue: 'Home-style Moroccan',
      factsSettingLabel: 'Setting',
      factsSettingValue: 'Family restaurant',
      factsPriceLabel: 'Typical spend',
      factsPriceValue: '50–100 MAD',
      factsPriceNote: 'Per person, indicative',
      factsAreaLabel: 'Quarter',
      factsAreaValue: 'Sebaghine, Meknes',
      featuredEyebrow: 'From the table',
      featuredTitle: 'Dishes locals and travelers ask for',
      featuredIntro:
        'Classics most often associated with YA HALA. Today’s dishes and final prices are always confirmed directly with the restaurant.',
      seeFullMenu: 'Full menu',
      aboutEyebrow: 'The house',
      aboutTitle: 'Sit down, break bread, pour the tea',
      aboutBody:
        'In Meknes, a meal is meant to take its time. Guests come to YA HALA for a warm clay tagine, couscous, or a glass of mint tea just off the lively streets of Sebaghine.',
      aboutSecondary:
        'Nothing staged or hurried—straightforward food, a family welcome, and a straightforward address in the Medina.',
      galleryEyebrow: 'From the kitchen',
      galleryTitle: 'Plates & drinks in focus',
      galleryIntro:
        'A visual look at the Moroccan classics and drinks served throughout the day.',
      locationEyebrow: 'Directions',
      locationTitle: 'Finding YA HALA in Meknes',
      locationIntro:
        'Set on foot inside the Medina in Sebaghine. Call ahead to confirm today’s hours before visiting.',
      hoursTitle: 'Indicative hours',
      hoursPendingNote:
        'Opening times vary across online listings; a quick call is the best way to confirm.',
    },
    menu: {
      eyebrow: 'The menu',
      title: 'Dishes & drinks',
      subtitle:
        'Clay tagines, Moroccan staples, warm bread, salads, and drinks served throughout the day.',
      disclaimerNote:
        'Indicative listing of dishes commonly served. Final pricing and daily availability are confirmed directly by YA HALA.',
      categories: {
        all: 'All',
        tagines: 'Tagines',
        traditional: 'Classics',
        salads: 'Starters & Bread',
        desserts: 'Desserts',
        drinks: 'Drinks',
      },
      emptyMessage: 'No dishes in this section at the moment.',
      inquiryTitle: 'Check what is on today',
      inquiryBody:
        'Dishes such as couscous and desserts can vary by day. Call or email the house for exact availability.',
    },
    about: {
      eyebrow: 'The house',
      title: 'YA HALA, Medina of Meknes',
      subtitle:
        'A family-run dining room anchored in everyday Moroccan hospitality.',
      pillarsTitle: 'How we host',
      pillars: [
        {
          number: '01',
          title: 'The classics, kept honest',
          body: 'Chicken and beef tagines, couscous, pastilla, zaalouk, and warm round bread—the core dishes of the Moroccan table.',
        },
        {
          number: '02',
          title: 'A family welcome',
          body: 'Whether walking in from the neighborhood or passing through Meknes, every table is received with the same calm warmth.',
        },
        {
          number: '03',
          title: 'Rooted in Sebaghine',
          body: 'Located at 10 Sidi Amar Bouaouada Sebaghine, woven right into the historic street life of the Medina.',
        },
      ],
      medinaTitle: 'A quiet pause inside the old city',
      medinaBody:
        'Between walks through Meknes, YA HALA keeps things simple: hot clay cookware on the table, freshly pressed orange juice, and mint tea poured to order.',
      profileTitle: 'Practical details',
      profileRows: [
        { label: 'Name', value: 'YA HALA' },
        { label: 'Quarter', value: 'Sebaghine, Medina of Meknes' },
        {
          label: 'Address',
          value: '10 Sidi Amar Bouaouada Sebaghine, 50030 Meknes, Morocco',
        },
        { label: 'Kitchen', value: 'Traditional Moroccan' },
        { label: 'Character', value: 'Family-run restaurant' },
        {
          label: 'Typical spend',
          value: '50–100 MAD per person',
          note: 'Estimated range, confirmed in house',
        },
      ],
      closingNoteTitle: 'Always easiest to confirm directly',
      closingNoteBody:
        'Exact hours, daily specials, and final prices are confirmed directly by the restaurant. Feel free to call before dropping in.',
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Dishes & drinks',
      subtitle:
        'A visual selection highlighting traditional Moroccan plates and drinks.',
      integrityNote:
        'Images below are illustrative dish photography. Real visitor photographs remain linked on the platforms below.',
      categories: {
        all: 'All',
        dishes: 'Dishes',
        interior: 'Dining & Decor',
        exterior: 'Entrance',
        hospitality: 'Tea & Drinks',
      },
      sourceSectionTitle: 'Visitor photo albums',
      sourceSectionBody:
        'Browse additional photographs shared by guests visiting YA HALA in Meknes:',
      openLightboxHint: 'Enlarge',
      lightboxPendingNote:
        'Open the link to view the actual photograph of this space on Google Maps.',
      counterLabel: '/',
    },
    contact: {
      eyebrow: 'Contact & Directions',
      title: 'Visit the house',
      subtitle:
        'Address, phone, email, and map directions for reaching Sebaghine in Meknes.',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      whatsappLabel: 'Message on WhatsApp',
      whatsappUnconfirmedTag: 'Confirm WhatsApp availability on this number',
      hoursLabel: 'Indicative hours',
      hoursDisclaimer:
        'Hours may vary by day—please call ahead to confirm.',
      priceEstimateLabel: 'Typical spend',
      priceEstimateValue: '50–100 MAD / person',
      priceEstimateDisclaimer: 'Estimated range, not binding.',
      mapTitle: 'Google Maps — YA HALA Meknes',
      mapCaption:
        '10 Sidi Amar Bouaouada Sebaghine, 50030 Meknes, Morocco.',
      socialTitle: 'Social',
      socialPendingNote: 'Official accounts to be confirmed.',
    },
    whatsappModal: {
      title: 'Reach YA HALA',
      body: '+212 649-988816 is the restaurant’s listed number. Because WhatsApp availability is not yet confirmed, you can open WhatsApp or simply call.',
      prefilledMessage:
        'Hello YA HALA, I would like to check today’s opening hours and available dishes.',
      openWhatsapp: 'Open WhatsApp',
      callInstead: 'Call',
      emailInstead: 'Send Email',
    },
    cart: {
      openCart: 'Order',
      title: 'Your selection',
      emptyTitle: 'Nothing selected yet',
      emptyBody: 'Add dishes from the menu to draft your order message.',
      browseMenu: 'View the menu',
      addToCart: 'Add',
      addedToast: 'added',
      viewCart: 'Open',
      samplePriceBadge: 'Indicative prices — confirmed with the house',
      unitPrice: 'Each',
      quantity: 'Qty',
      subtotal: 'Subtotal',
      total: 'Estimated total',
      increaseQty: 'Increase',
      decreaseQty: 'Decrease',
      removeItem: 'Remove',
      emptyCart: 'Clear selection',
      emptyConfirm: 'Clear all',
      cancel: 'Cancel',
      proceedToConfirm: 'Prepare WhatsApp order',
      backToCart: 'Back to selection',
      whatsappNotice:
        'Availability and final totals are confirmed directly by YA HALA.',
      checkoutTitle: 'Send via WhatsApp',
      summaryTitle: 'Summary',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Amine Benali',
      nameRequired: 'Please enter your name.',
      orderTypeLabel: 'Fulfillment',
      takeaway: 'Takeaway',
      delivery: 'Delivery',
      addressLabel: 'Address in Meknes',
      addressPlaceholder: 'Quarter, street, landmark',
      addressRequired: 'Please enter a delivery address.',
      notesLabel: 'Notes (optional)',
      notesPlaceholder: 'Pickup time, allergies, preferences…',
      messagePreviewTitle: 'Prepared message',
      confirmButton: 'Send order via WhatsApp',
      copyOrder: 'Copy message',
      copiedOrder: 'Copied',
      priceGateTitle: 'Final pricing confirmed by phone or message',
      priceGateBody:
        'Displayed prices are indicative. Open a WhatsApp draft or copy the list to confirm the exact total with the restaurant.',
      testDraftButton: 'Open WhatsApp draft',
      redirectNotice:
        'WhatsApp opens with your message ready—review the details and press Send.',
      openAgain: 'Open WhatsApp again',
      clearAfterOrder: 'Clear cart',
      orderHeader: 'YA HALA — New Order',
      draftTag: '[To confirm — indicative prices]',
      msgCustomer: 'Name',
      msgType: 'Order type',
      msgAddress: 'Address',
      msgDetails: 'Items',
      msgTotal: 'Estimated total',
      msgNotes: 'Notes',
      msgNone: 'None',
      msgClosing:
        'Please confirm availability and the exact total. Thank you.',
      notOrderable: 'Ask in house for daily availability',
    },
    footer: {
      tagline: 'Family-run Moroccan cooking on Sebaghine, Meknes.',
      navigationTitle: 'Pages',
      contactTitle: 'Visit & contact',
      referencesTitle: 'Visitor photos',
      referencesNote: 'Public pages featuring guest photos of YA HALA.',
      photoNote:
        'Dish images shown are illustrative photography.',
      viewOnMaps: 'Google Maps location',
    },
  },
};
