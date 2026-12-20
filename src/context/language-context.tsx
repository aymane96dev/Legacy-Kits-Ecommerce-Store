"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { Loader2 } from "lucide-react";
import { LanguageCode } from "@/components/common/flag-icon";

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: Record<LanguageCode, LanguageOption> = {
  en: { code: "en", name: "English", nativeName: "English", dir: "ltr" },
  fr: { code: "fr", name: "French", nativeName: "Français", dir: "ltr" },
  ar: { code: "ar", name: "Arabic", nativeName: "العربية", dir: "rtl" },
};

export const LANGUAGE_LIST: LanguageOption[] = [
  LANGUAGES.en,
  LANGUAGES.fr,
  LANGUAGES.ar,
];

const TRANSLATIONS = {
  en: {
    announcement: {
      auth: "100% Hand-Authenticated Vintage Original Shirts",
      dropTitle: "Winter Archive Drop",
      dropDesc: "1982–1998 Continental Classics Just Catalogued",
      dispatch: "Complimentary Global Dispatch Over £150",
    },
    header: {
      vaultCertified: "Vault Certified",
      provenanceStandard: "Provenance Standard",
      handVerified: "100% Hand-Verified",
      searchLabel: "Search collection",
      savedLabel: "Saved items",
      translating: "Translating Archive...",
      languageMenuTitle: "Store Language",
    },
    nav: {
      archive: "The Archive",
      fullArchive: "The Full Archive",
      clubs: "Club Originals",
      nations: "National Squads",
      nationalIcons: "National Icons",
      goldenEra: "Golden Era (80s–90s)",
      grails: "Match Worn & Grails",
      stories: "Provenance & Stories",
      provenanceAuth: "Provenance & Authentication",
      badgeRare: "Rare",
      badgeVerified: "Verified",
    },
    currency: {
      storeCurrency: "Store Currency",
      selectCurrency: "Select Currency",
    },
    cart: {
      title: "ARCHIVE BAG",
      relicSingular: "RELIC",
      relicPlural: "RELICS",
      emptyTitle: "YOUR ARCHIVE BAG IS EMPTY",
      emptyDesc: "No historic jerseys or match relics are currently reserved in your bag.",
      explore: "Explore Archive",
      remove: "Remove",
      each: "each",
      overallTotal: "Overall Archive Total",
      authSeal: "Includes 12-point authentication seal",
      clear: "Clear",
      checkout: "Reserve & Checkout",
      checkoutAlert: "Proceeding to archival checkout...",
      complimentaryDispatch: "Complimentary worldwide insured dispatch",
      addToBag: "Add to Bag",
      reserved: "Reserved",
    },
    favorites: {
      title: "SAVED FAVOURITES",
      itemSingular: "KIT",
      itemPlural: "KITS",
      emptyTitle: "NO FAVOURITES SAVED YET",
      emptyDesc: "Tap the heart on any archival shirt to curate your personal shortlist.",
      explore: "Explore Archive",
      remove: "Remove",
      clear: "Clear",
      viewAll: "Browse All Shirts",
      addToFavorites: "Save to favourites",
      removeFromFavorites: "Remove from favourites",
      closeLabel: "Close favourites",
      savedSeal: "Saved locally on this device",
    },
    home: {
      eyebrow: "Winter Archival Drop Catalogued",
      heroLine1: "THE ARCHIVE OF",
      heroLine2: "FOOTBALL MAJESTY",
      heroSubtitle:
        "Curated original match-worn shirts, iconic 1980s and 90s club shirts, and certified relics from football's greatest eras.",
      exploreCta: "Explore The Archive",
      authCta: "Our 12-Point Authentication",
      cred1: "Zero Reproductions",
      cred2: "Lifetime Certificate",
      cred3: "Archival Museum Boxes",
      erasEyebrow: "Curated Timelines",
      erasTitle: "JOURNEY BY GOLDEN ERA",
      erasSubtitle: "Every period defined by unique fabrication and design ethos",
      eras: [
        { era: "1970s", title: "The Pioneers", desc: "Heavy cotton, embroidered crests, and Total Football" },
        { era: "1980s", title: "Continental Elegance", desc: "Geometric jacquards, felt sponsors, and European royalty" },
        { era: "1990s", title: "The Golden Age", desc: "Explosive graphics, oversized collars, and cultural immortality" },
        { era: "2000s", title: "Modern Classics", desc: "Dual-layer technology, Total 90, and Galáctico glamour" },
      ],
      featuredEyebrow: "Rare Catalogued Pieces",
      featuredTitle: "CURATED ARCHIVE SELECTION",
      viewAll: "View All Shirts",
      shirtSuffix: "Shirt",
      kitSuffix: "Kit",
      archivalValue: "Archival Value",
      standardBadge: "The Legacy Kits Standard",
      standardTitle: "WHERE FOOTBALL HISTORY IS PRESERVED",
      standardQuote:
        "In an era of counterfeit reproductions and mass-manufactured fast fashion, we champion the integrity of the original stitch. Every shirt in our collection is an indelible artifact from the pitch.",
      standardCta: "Read Provenance Standards",
    },
    footer: {
      authTitle: "12-Point Authentication",
      authDesc:
        "Every kit undergoes rigorous textile weave analysis, crest embroidery scrutiny, and provenance verification.",
      guaranteeTitle: "Lifetime Authenticity Guarantee",
      guaranteeDesc:
        "Issued with an archival certificate of authenticity, signed and catalogued in our permanent ledger.",
      packingTitle: "Archival Preservation Packing",
      packingDesc:
        "Dispatched in acid-free tissue and custom heritage presentation boxes for lifetime collection care.",
      locationTag: "Curated Football Heritage • London & Milan",
      manifesto:
        "\"Football is not merely sport; it is tactile memory woven into jacquard, felt, and acetate. We preserve the holy relics of the beautiful game.\"",
      dealersSince: "Independent Archival Dealers Since 1974",
      colEras: "By Golden Era",
      eraLinks: [
        "1970s Pioneers & Total Football",
        "1980s Continental Glory",
        "1990s Patterned Masterpieces",
        "Early 2000s Modern Classics",
        "Match Issue & Player Spec",
      ],
      colVault: "The Vault",
      vaultLinks: [
        "Our Authentication Process",
        "Condition & Grading Guide",
        "Vintage Garment Preservation",
        "Consign or Sell Your Grail",
        "Archival Dispatch & Customs",
      ],
      gazetteTitle: "The Archival Gazette",
      gazetteDesc:
        "Gain 48-hour priority access to newly catalogued vintage drops and private museum acquisitions.",
      emailPlaceholder: "Enter your email",
      gazetteNote: "Curated quarterly drops. Strictly no spam.",
      copyright:
        "© 2026 Legacy Kits Archive Ltd. All rights reserved. Registered in England & Wales.",
      terms: "Terms of Provenance",
      privacy: "Privacy Policy",
      cookies: "Cookie Preferences",
    },
  },
  fr: {
    announcement: {
      auth: "Maillots Vintage Originaux Authentifiés à la Main à 100%",
      dropTitle: "Collection Archive d'Hiver",
      dropDesc: "Classiques Continentaux 1982–1998 Nouvellement Catalogués",
      dispatch: "Expédition Mondiale Offerte Dès 150 £",
    },
    header: {
      vaultCertified: "Certifié Vault",
      provenanceStandard: "Standard de Provenance",
      handVerified: "100% Vérifié à la Main",
      searchLabel: "Rechercher dans la collection",
      savedLabel: "Articles sauvegardés",
      translating: "Traduction des Archives...",
      languageMenuTitle: "Langue du Magasin",
    },
    nav: {
      archive: "Les Archives",
      fullArchive: "Toutes les Archives",
      clubs: "Originaux des Clubs",
      nations: "Sélections Nationales",
      nationalIcons: "Icônes Nationales",
      goldenEra: "Âge d'Or (80s–90s)",
      grails: "Portés en Match & Graals",
      stories: "Provenance & Histoires",
      provenanceAuth: "Provenance & Authentification",
      badgeRare: "Rare",
      badgeVerified: "Vérifié",
    },
    currency: {
      storeCurrency: "Devise du Magasin",
      selectCurrency: "Choisir la Devise",
    },
    cart: {
      title: "PANIER ARCHIVE",
      relicSingular: "PIÈCE",
      relicPlural: "PIÈCES",
      emptyTitle: "VOTRE PANIER ARCHIVE EST VIDE",
      emptyDesc: "Aucun maillot historique ou relique de match n'est actuellement réservé.",
      explore: "Explorer les Archives",
      remove: "Retirer",
      each: "l'unité",
      overallTotal: "Total Général des Archives",
      authSeal: "Inclut le sceau d'authentification en 12 points",
      clear: "Vider",
      checkout: "Réserver & Commander",
      checkoutAlert: "Redirection vers le paiement d'archive...",
      complimentaryDispatch: "Expédition mondiale assurée offerte",
      addToBag: "Ajouter",
      reserved: "Réservé",
    },
    favorites: {
      title: "FAVORIS SAUVEGARDÉS",
      itemSingular: "MAILLOT",
      itemPlural: "MAILLOTS",
      emptyTitle: "AUCUN FAVORI ENREGISTRÉ",
      emptyDesc: "Cliquez sur le cœur d'un maillot pour créer votre sélection personnelle.",
      explore: "Explorer les Archives",
      remove: "Retirer",
      clear: "Vider",
      viewAll: "Voir Tous les Maillots",
      addToFavorites: "Ajouter aux favoris",
      removeFromFavorites: "Retirer des favoris",
      closeLabel: "Fermer les favoris",
      savedSeal: "Enregistré localement sur cet appareil",
    },
    home: {
      eyebrow: "Collection Archive d'Hiver Cataloguée",
      heroLine1: "L'ARCHIVE DE LA",
      heroLine2: "MAJESTÉ DU FOOTBALL",
      heroSubtitle:
        "Maillots originaux portés en match, pièces iconiques des années 80 et 90 et reliques certifiées des plus grandes époques du football.",
      exploreCta: "Explorer les Archives",
      authCta: "Authentification en 12 Points",
      cred1: "Zéro Reproduction",
      cred2: "Certificat à Vie",
      cred3: "Coffrets de Musée",
      erasEyebrow: "Chronologies Choisies",
      erasTitle: "VOYAGE PAR ÂGE D'OR",
      erasSubtitle: "Chaque période définie par un tissage et un design uniques",
      eras: [
        { era: "1970s", title: "Les Pionniers", desc: "Coton épais, écussons brodés et Football Total" },
        { era: "1980s", title: "Élégance Continentale", desc: "Jacquards géométriques, sponsors feutrés et royauté européenne" },
        { era: "1990s", title: "L'Âge d'Or", desc: "Motifs explosifs, cols oversize et immortalité culturelle" },
        { era: "2000s", title: "Classiques Modernes", desc: "Technologie double couche, Total 90 et glamour Galáctico" },
      ],
      featuredEyebrow: "Pièces Rares Cataloguées",
      featuredTitle: "SÉLECTION D'ARCHIVES",
      viewAll: "Voir Tous les Maillots",
      shirtSuffix: "Maillot",
      kitSuffix: "Tenue",
      archivalValue: "Valeur d'Archive",
      standardBadge: "Le Standard Legacy Kits",
      standardTitle: "LÀ OÙ L'HISTOIRE DU FOOTBALL EST PRÉSERVÉE",
      standardQuote:
        "À l'ère des reproductions contrefaites et de la mode éphémère, nous défendons l'intégrité de la couture d'origine. Chaque maillot est un artefact indélébile du terrain.",
      standardCta: "Normes de Provenance",
    },
    footer: {
      authTitle: "Authentification en 12 Points",
      authDesc:
        "Chaque maillot subit une analyse rigoureuse du tissage, des broderies et de la provenance.",
      guaranteeTitle: "Garantie d'Authenticité à Vie",
      guaranteeDesc:
        "Délivré avec un certificat d'authenticité signé et répertorié dans notre registre permanent.",
      packingTitle: "Emballage de Conservation",
      packingDesc:
        "Expédié dans du papier de soie sans acide et des coffrets patrimoine sur mesure.",
      locationTag: "Patrimoine Footballistique • Londres & Milan",
      manifesto:
        "\"Le football n'est pas qu'un sport ; c'est une mémoire tactile tissée dans le jacquard, le feutre et l'acétate. Nous préservons les reliques sacrées du beau jeu.\"",
      dealersSince: "Marchands d'Archives Indépendants Depuis 1974",
      colEras: "Par Âge d'Or",
      eraLinks: [
        "Pionniers 1970 & Football Total",
        "Gloire Continentale 1980",
        "Chefs-d'œuvre des Années 1990",
        "Classiques Modernes 2000",
        "Maillots de Match & Joueurs",
      ],
      colVault: "Le Coffre-Fort",
      vaultLinks: [
        "Notre Processus d'Authentification",
        "Guide d'État & de Notation",
        "Préservation des Textiles Vintage",
        "Déposer ou Vendre Votre Graal",
        "Expédition & Douanes",
      ],
      gazetteTitle: "La Gazette des Archives",
      gazetteDesc:
        "Accédez en avant-première (48h) aux nouveaux arrivages vintage et acquisitions privées.",
      emailPlaceholder: "Entrez votre e-mail",
      gazetteNote: "Sorties trimestrielles sélectionnées. Zéro spam.",
      copyright:
        "© 2026 Legacy Kits Archive Ltd. Tous droits réservés. Enregistré en Angleterre et au Pays de Galles.",
      terms: "Conditions de Provenance",
      privacy: "Confidentialité",
      cookies: "Préférences Cookies",
    },
  },
  ar: {
    announcement: {
      auth: "قمصان كلاسيكية أصلية موثقة يدوياً بنسبة 100%",
      dropTitle: "إصدار أرشيف الشتاء",
      dropDesc: "فهرسة كلاسيكيات أوروبا 1982–1998 حديثاً",
      dispatch: "شحن عالمي مجاني للطلبات فوق 150 £",
    },
    header: {
      vaultCertified: "معتمد من الخزنة",
      provenanceStandard: "معيار الأصالة",
      handVerified: "مفحوص يدوياً 100%",
      searchLabel: "ابحث في المجموعة",
      savedLabel: "العناصر المحفوظة",
      translating: "جاري ترجمة المتجر...",
      languageMenuTitle: "لغة المتجر",
    },
    nav: {
      archive: "الأرشيف",
      fullArchive: "الأرشيف الكامل",
      clubs: "أطقم الأندية الأصلية",
      nations: "المنتخبات الوطنية",
      nationalIcons: "أيقونات المنتخبات",
      goldenEra: "العصر الذهبي (80-90)",
      grails: "قمصان المباريات والنوادر",
      stories: "التوثيق والقصص",
      provenanceAuth: "الأصالة والتوثيق",
      badgeRare: "نادر",
      badgeVerified: "موثق",
    },
    currency: {
      storeCurrency: "عملة المتجر",
      selectCurrency: "اختر العملة",
    },
    cart: {
      title: "حقيبة الأرشيف",
      relicSingular: "قطعة",
      relicPlural: "قطع",
      emptyTitle: "حقيبة الأرشيف فارغة",
      emptyDesc: "لا توجد قمصان تاريخية أو قطع مباريات محجوزة حالياً في حقيبتك.",
      explore: "استكشف الأرشيف",
      remove: "حذف",
      each: "للقطعة",
      overallTotal: "الإجمالي الكلي للأرشيف",
      authSeal: "يشمل ختم التوثيق ذو الـ 12 نقطة",
      clear: "إفراغ",
      checkout: "حجز وإتمام الطلب",
      checkoutAlert: "جاري الانتقال إلى صفحة الدفع...",
      complimentaryDispatch: "شحن دولي مؤمّن ومجاني",
      addToBag: "أضف للحقيبة",
      reserved: "تم الحجز",
    },
    favorites: {
      title: "المفضلة المحفوظة",
      itemSingular: "قميص",
      itemPlural: "قمصان",
      emptyTitle: "لا توجد قمصان في المفضلة",
      emptyDesc: "اضغط على أيقونة القلب على أي قميص لحفظه في قائمتك الخاصة.",
      explore: "استكشف الأرشيف",
      remove: "حذف",
      clear: "إفراغ",
      viewAll: "عرض جميع القمصان",
      addToFavorites: "إضافة إلى المفضلة",
      removeFromFavorites: "إزالة من المفضلة",
      closeLabel: "إغلاق المفضلة",
      savedSeal: "محفوظ محلياً على هذا الجهاز",
    },
    home: {
      eyebrow: "تمت فهرسة إصدار أرشيف الشتاء",
      heroLine1: "أرشيف",
      heroLine2: "عظمة كرة القدم",
      heroSubtitle:
        "قمصان أصلية ارتداها اللاعبون في المباريات، وأطقم الأندية الأيقونية في الثمانينيات والتسعينيات، ومقتنيات موثقة من أعظم عصور كرة القدم.",
      exploreCta: "استكشف الأرشيف",
      authCta: "توثيق الـ 12 نقطة",
      cred1: "بلا أي نسخ مقلدة",
      cred2: "شهادة أصالة مدى الحياة",
      cred3: "صناديق حفظ متحفية",
      erasEyebrow: "حقَب زمنية مختارة",
      erasTitle: "رحلة عبر العصور الذهبية",
      erasSubtitle: "كل حقبة تتميز بنسيج فريد وفلسفة تصميم خالدة",
      eras: [
        { era: "1970s", title: "الرواد", desc: "قطن ثقيل، شعارات مطرزة، وكرة القدم الشاملة" },
        { era: "1980s", title: "الأناقة الأوروبية", desc: "نقوش الجاكار الهندسية، الرعاة المخملية، والمجد القاري" },
        { era: "1990s", title: "العصر الذهبي", desc: "تصاميم جريئة، ياقات كلاسيكية، وخلود ثقافي" },
        { era: "2000s", title: "كلاسيكيات حديثة", desc: "تقنية الطبقات المزدوجة، توتال 90، وبريق الجالاكتيكوس" },
      ],
      featuredEyebrow: "قطع نادرة مفهرسة",
      featuredTitle: "مختارات الأرشيف المميزة",
      viewAll: "عرض كل القمصان",
      shirtSuffix: "قميص",
      kitSuffix: "طقم",
      archivalValue: "القيمة الأرشيفية",
      standardBadge: "معيار ليغاسي كيتس",
      standardTitle: "حيث يُحفظ تاريخ كرة القدم",
      standardQuote:
        "في عصر النسخ المقلدة والأزياء السريعة، نتمسك بأصالة الغرزة الأولى. كل قميص في مجموعتنا هو أثر خالد من أرضية الملعب.",
      standardCta: "اقرأ معايير التوثيق",
    },
    footer: {
      authTitle: "توثيق من 12 نقطة",
      authDesc:
        "يخضع كل قميص لفحص دقيق للنسيج، وتطريز الشعار، والتحقق من المصدر التاريخي.",
      guaranteeTitle: "ضمان الأصالة مدى الحياة",
      guaranteeDesc:
        "يصدر مع شهادة أصالة أرشيفية موقعة ومفهرسة في سجلنا الدائم.",
      packingTitle: "تغليف حفظ أرشيفي",
      packingDesc:
        "يُشحن في ورق خالٍ من الأحماض وصناديق عرض تراثية مخصصة للحفاظ عليه مدى الحياة.",
      locationTag: "تراث كرة القدم المختار • لندن وميلانو",
      manifesto:
        "\"كرة القدم ليست مجرد رياضة؛ إنها ذاكرة ملموسة منسوجة في القماش والمخمل. نحن نحفظ الآثار المقدسة للعبة الجميلة.\"",
      dealersSince: "تجار أرشيف مستقلون منذ 1974",
      colEras: "حسب العصر الذهبي",
      eraLinks: [
        "رواد السبعينيات وكرة القدم الشاملة",
        "مجد الثمانينيات القاري",
        "روائع التسعينيات المزخرفة",
        "كلاسيكيات الألفية الحديثة",
        "إصدارات المباريات واللاعبين",
      ],
      colVault: "الخزنة",
      vaultLinks: [
        "عملية التوثيق لدينا",
        "دليل الحالة والتقييم",
        "الحفاظ على الملابس الكلاسيكية",
        "اعرض أو بع قطعتك النادرة",
        "الشحن الأرشيفي والجمارك",
      ],
      gazetteTitle: "النشرة الأرشيفية",
      gazetteDesc:
        "احصل على أولوية الوصول قبل 48 ساعة للإصدارات الكلاسيكية الجديدة والمقتنيات الخاصة.",
      emailPlaceholder: "أدخل بريدك الإلكتروني",
      gazetteNote: "إصدارات فصلية مختارة. بدون رسائل مزعجة.",
      copyright:
        "© 2026 Legacy Kits Archive Ltd. جميع الحقوق محفوظة. مسجلة في إنجلترا وويلز.",
      terms: "شروط الأصالة",
      privacy: "سياسة الخصوصية",
      cookies: "تفضيلات ملفات الارتباط",
    },
  },
} as const;

export type TranslationSet = (typeof TRANSLATIONS)[LanguageCode];

interface LanguageContextType {
  language: LanguageCode;
  currentLanguage: LanguageOption;
  setLanguage: (code: LanguageCode) => void;
  isTranslating: boolean;
  t: TranslationSet;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "legacy_kits_language";

function subscribeLanguage(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener("language-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("language-change", callback);
  };
}

function getLanguageSnapshot(): LanguageCode {
  if (typeof window === "undefined") return "en";
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (saved && LANGUAGES[saved]) return saved;
  } catch {
    // Ignore storage errors
  }
  return "en";
}

function getLanguageServerSnapshot(): LanguageCode {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageServerSnapshot
  );
  const [isTranslating, setIsTranslating] = useState(false);

  // Sync HTML lang & dir attributes with current language
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = LANGUAGES[language].dir;
  }, [language]);

  const setLanguage = useCallback(
    (code: LanguageCode) => {
      if (code === language || isTranslating) return;

      // Blur the page and show center loading spinner before switching
      setIsTranslating(true);

      setTimeout(() => {
        try {
          localStorage.setItem(STORAGE_KEY, code);
          window.dispatchEvent(new Event("language-change"));
        } catch {
          // Ignore storage errors
        }

        // Slight settle time for smooth visual transition
        setTimeout(() => {
          setIsTranslating(false);
        }, 120);
      }, 500);
    },
    [language, isTranslating]
  );

  const currentLanguage = LANGUAGES[language];
  const t = TRANSLATIONS[language];

  return (
    <LanguageContext.Provider
      value={{
        language,
        currentLanguage,
        setLanguage,
        isTranslating,
        t,
      }}
    >
      {children}

      {/* Full-page blur & centered loading animation during translation */}
      {isTranslating && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/60 backdrop-blur-md transition-all duration-200 animate-in fade-in-0"
          role="status"
          aria-live="polite"
          aria-label={t.header.translating}
        >
          <div className="flex flex-col items-center gap-3.5 bg-card border border-vintage-gold/70 px-8 py-6 shadow-2xl">
            <div className="relative flex items-center justify-center">
              <Loader2 className="w-9 h-9 text-primary-red animate-spin" />
              <span className="absolute w-2 h-2 rotate-45 bg-vintage-gold" />
            </div>
            <span className="font-heading text-xl tracking-widest text-charcoal">
              {t.header.translating}
            </span>
          </div>
        </div>
      )}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
