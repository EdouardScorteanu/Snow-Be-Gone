import type { Language } from '../utils/pricing';

export const BUSINESS_INFO = {
  brandName: 'Snow Be Gone',
  phoneDisplay: '(438) 813-3482',
  phoneIntl: '+1 (438) 813-3482',
  phoneUri: '+14388133482',
  email: 'edouardscorteanu@gmail.com',
} as const;

export interface TranslationDictionary {
  pageTitle: string;
  navServices: string;
  navPricing: string;
  navEstimate: string;
  navContact: string;
  navBook: string;
  languageSwitchLabel: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaCall: string;
  heroImageAlt: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  stat3Value: string;
  stat3Label: string;
  servicesTitle: string;
  servicesSubtitle: string;
  services: {
    index: string;
    title: string;
    description: string;
  }[];
  pricingTitle: string;
  pricingSubtitle: string;
  plan1Title: string;
  plan1Desc: string;
  plan1PriceValue: string;
  plan1PriceUnit: string;
  plan1Bullets: string[];
  plan1Btn: string;
  plan2Kicker: string;
  plan2Title: string;
  plan2Desc: string;
  plan2PriceValue: string;
  plan2PriceUnit: string;
  plan2Bullets: string[];
  plan2Btn: string;
  estTitle: string;
  estSubtitle: string;
  estSizeLabel: string;
  estSizeSmall: string;
  estSizeMed: string;
  estSizeLarge: string;
  estPatioLabel: string;
  estPatioNo: string;
  estPatioYes: string;
  estSnowLabel: string;
  estSnowLight: string;
  estSnowMod: string;
  estSnowHeavy: string;
  estToggleTitle: string;
  estToggleSub: string;
  estReferralLabel: string;
  estReferralPh: string;
  estReferralApplied: string;
  estResultLabel: string;
  estSavingsNote: string;
  estReferralNote: string;
  estStandardNote: string;
  estDisclaimer: string;
  estCta: string;
  contactTitle: string;
  contactSubtitle: string;
  referralBannerTitle: string;
  referralBannerDesc: string;
  directText: string;
  formNameLabel: string;
  formNamePh: string;
  formPhoneLabel: string;
  formPhonePh: string;
  formAddressLabel: string;
  formAddressPh: string;
  formPlanLabel: string;
  formPlanSeasonal: string;
  formPlanOneTime: string;
  formReferralLabel: string;
  formReferralPh: string;
  formReferralHint: string;
  formNotesLabel: string;
  formNotesPh: string;
  formSubmit: string;
  formSubmitting: string;
  errorNameRequired: string;
  errorContactRequired: string;
  errorContactInvalid: string;
  errorAddressRequired: string;
  errorReferralInvalid: string;
  errorSubmitFailed: string;
  msgSentDirect: string;
  msgSavedWithFallback: string;
  msgSmsBtn: string;
  msgEmailBtn: string;
  msgCopyBtn: string;
  msgCopiedBtn: string;
  yourReferralTitle: string;
  yourReferralDesc: string;
  copyCodeBtn: string;
  copiedCodeBtn: string;
  notePrefix: string;
  notePatio: string;
  noteSnow: string;
  noteReferral: string;
  noteEst: string;
  msgIntro: string;
  msgName: string;
  msgContact: string;
  msgAddress: string;
  msgPlan: string;
  msgReferral: string;
  msgDetails: string;
  msgSubjectPrefix: string;
  footerRights: string;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    pageTitle: 'Snow Be Gone | Reliable Driveway & Patio Clearing',
    navServices: 'Services',
    navPricing: 'Pricing',
    navEstimate: 'Estimate',
    navContact: 'Contact',
    navBook: 'Book Now',
    languageSwitchLabel: 'Page language',
    heroKicker: 'Local Neighborhood Hand-Shoveling',
    heroTitle: 'Fast, Honest Snow Shoveling—Without the Backache.',
    heroSubtitle:
      'From quick $15 small entrance clears to full-season coverage within 1–2 days of every snowfall. Fair prices adjusted to the actual work needed.',
    heroCtaPrimary: 'Request a Shoveling',
    heroCtaCall: 'Call (438) 813-3482',
    heroImageAlt:
      'Freshly hand-shoveled residential stone steps and cleared dark driveway framed by crisp winter snow',
    stat1Value: '$15',
    stat1Label: 'Small Entrance Base',
    stat2Value: '1–2 Days',
    stat2Label: 'Seasonal Turnaround',
    stat3Value: '15% Off',
    stat3Label: 'Every Seasonal Visit',
    servicesTitle: 'What We Clear',
    servicesSubtitle:
      'Hand-shoveled with care so your surfaces, borders, and steps stay clean and undamaged.',
    services: [
      {
        index: '01.',
        title: 'Driveways',
        description:
          'Single, double, or extended driveways cleared out cleanly so you can get in and out without getting stuck.',
      },
      {
        index: '02.',
        title: 'Patios & Decks',
        description:
          'Keep your back patio, side entrances, and outdoor spaces accessible and safe from heavy snow buildup.',
      },
      {
        index: '03.',
        title: 'Walkways & Steps',
        description:
          'Front paths, stairs, and mailbox access shoveled down to the pavement to keep deliveries and guests safe.',
      },
    ],
    pricingTitle: 'Simple, Fair Pricing',
    pricingSubtitle:
      'You only pay for the size of your property and how much snow actually fell.',
    plan1Title: 'Pay Per Job',
    plan1Desc:
      'Best if you only need help after heavy storms or occasional busy days.',
    plan1PriceValue: '$15',
    plan1PriceUnit: 'base · small entrance',
    plan1Bullets: [
      '$15 base price for a small entrance in light snow',
      'Price scales fairly with driveway and patio size',
      'Adjusted for heavy or substantial snowfalls',
      'No commitment—just message when you need a clear',
    ],
    plan1Btn: 'Book a One-Time Job',
    plan2Kicker: '15% Discount Applied',
    plan2Title: 'Whole-Season Coverage',
    plan2Desc:
      'Automatic clearing all winter long without paying a rigid flat fee for dry weeks.',
    plan2PriceValue: '15% Off',
    plan2PriceUnit: '/ every shoveling',
    plan2Bullets: [
      'Cleared within 1–2 days after every snowfall',
      'Covers driveways, patios, and walkways',
      'Flexible price per visit based on actual work done',
      '15% discount automatically applied on every visit',
    ],
    plan2Btn: 'Get Seasonal Priority',
    estTitle: 'Quick Price Estimator',
    estSubtitle:
      'Get a rough idea of what a shoveling costs based on your property and the snow.',
    estSizeLabel: 'Property Size',
    estSizeSmall: 'Small entrance ($15 base)',
    estSizeMed: 'Medium (2-car driveway)',
    estSizeLarge: 'Large (Wide / long driveway)',
    estPatioLabel: 'Add Patio / Extra Steps?',
    estPatioNo: 'No extra patio',
    estPatioYes: 'Yes, include patio & side steps',
    estSnowLabel: 'Snowfall Amount',
    estSnowLight: 'Light (under 10 cm / 4 in)',
    estSnowMod: 'Moderate (10–20 cm / 4–8 in)',
    estSnowHeavy: 'Heavy / Substantial (20+ cm / packed snow)',
    estToggleTitle: 'Apply Whole-Season 15% Discount',
    estToggleSub: 'Cleared within 1–2 days of snowfall',
    estReferralLabel: 'Referral Code (Optional)',
    estReferralPh: 'e.g. NEIGHBOR5',
    estReferralApplied: '5% referral discount applied',
    estResultLabel: 'Estimated Cost',
    estSavingsNote: 'Includes 15% Seasonal Discount',
    estReferralNote: 'Includes 5% Referral Discount',
    estStandardNote: 'Standard Pay-Per-Job Rate ($15 base)',
    estDisclaimer:
      'Final price is always confirmed fairly based on the exact snow weight, drifts, and work needed.',
    estCta: 'Request This Quote',
    contactTitle: 'Request a Shoveling',
    contactSubtitle:
      'Submit the form directly—no email sign-in needed—or reach out by phone or email.',
    referralBannerTitle: 'Referral Program — Save 5% on Any Shoveling',
    referralBannerDesc:
      'Have a referral code? Enter it below when requesting a shoveling to get 5% off. After submitting a request, you will also receive a 5% referral code to share with neighbors.',
    directText: 'Text Me',
    formNameLabel: 'Your Name',
    formNamePh: 'Alex Martin',
    formPhoneLabel: 'Your Phone or Email',
    formPhonePh: '(438) 555-0123',
    formAddressLabel: 'Street Address / Neighborhood',
    formAddressPh: '123 Maple Street',
    formPlanLabel: 'Service Type',
    formPlanSeasonal:
      'Whole-Season Plan (15% off every shoveling, 1–2 day turnaround)',
    formPlanOneTime:
      'One-Time Shoveling (Pay per job, $15 base for a small entrance)',
    formReferralLabel: 'Referral Code (Optional)',
    formReferralPh: 'e.g. NEIGHBOR5',
    formReferralHint: 'Have a neighbor referral code? Add it for 5% off.',
    formNotesLabel: 'Details (Driveway size, patio, gate code, etc.)',
    formNotesPh: 'Double driveway + back patio...',
    formSubmit: 'Send Request',
    formSubmitting: 'Sending Request...',
    errorNameRequired: 'Please enter your name.',
    errorContactRequired: 'Please enter your phone number or email.',
    errorContactInvalid: 'Enter a valid phone number or email address.',
    errorAddressRequired: 'Please enter your street address or neighborhood.',
    errorReferralInvalid:
      'Referral codes must be 3–24 letters, numbers, hyphens, or underscores.',
    errorSubmitFailed:
      'Could not send your request right now. Please try again or reach out directly.',
    msgSentDirect:
      'Request sent directly to Snow Be Gone! No sign-in needed—we will reach out shortly.',
    msgSavedWithFallback:
      'Your request has been saved. You can also tap below to send a quick email copy if urgent:',
    msgSmsBtn: 'Send via Text Message',
    msgEmailBtn: 'Send via Email',
    msgCopyBtn: 'Copy Request Text',
    msgCopiedBtn: 'Copied to Clipboard',
    yourReferralTitle: 'Your 5% Shareable Referral Code',
    yourReferralDesc:
      'Share this code with neighbors so they save 5% on their shoveling request:',
    copyCodeBtn: 'Copy Code',
    copiedCodeBtn: 'Code Copied',
    notePrefix: 'Property',
    notePatio: 'Patio',
    noteSnow: 'Snowfall',
    noteReferral: 'Referral',
    noteEst: 'Estimated range',
    msgIntro: "Hi! I'd like to request snow shoveling.",
    msgName: 'Name',
    msgContact: 'Contact',
    msgAddress: 'Address',
    msgPlan: 'Plan',
    msgReferral: 'Referral Code',
    msgDetails: 'Details',
    msgSubjectPrefix: 'Snow Shoveling Request',
    footerRights: 'Snow Be Gone',
  },
  fr: {
    pageTitle: 'Snow Be Gone | Déneigement Rapide d’Entrées et Patios',
    navServices: 'Services',
    navPricing: 'Tarifs',
    navEstimate: 'Estimation',
    navContact: 'Contact',
    navBook: 'Réserver',
    languageSwitchLabel: 'Langue de la page',
    heroKicker: 'Déneigement manuel dans votre quartier',
    heroTitle: 'Déneigement Rapide et Honnête — Sans Mal de Dos.',
    heroSubtitle:
      'À partir de 15 $ de base pour une petite entrée jusqu’à la couverture saisonnière en 1 à 2 jours après chaque chute de neige. Des tarifs justes selon le travail réel.',
    heroCtaPrimary: 'Demander un déneigement',
    heroCtaCall: 'Appeler (438) 813-3482',
    heroImageAlt:
      'Entrée résidentielle et marches en pierre fraîchement déneigées à la pelle par un matin d’hiver clair',
    stat1Value: '15 $',
    stat1Label: 'Base petite entrée',
    stat2Value: '1–2 jours',
    stat2Label: 'Délai saisonnier',
    stat3Value: '15 % de rabais',
    stat3Label: 'À chaque visite saisonnière',
    servicesTitle: 'Ce qu’on déneige',
    servicesSubtitle:
      'Déneigé à la pelle avec soin pour protéger vos surfaces, bordures et marches.',
    services: [
      {
        index: '01.',
        title: 'Entrées de garage',
        description:
          'Entrées simples, doubles ou longues dégagées proprement pour entrer et sortir sans rester pris.',
      },
      {
        index: '02.',
        title: 'Patios et balcons',
        description:
          'Gardez votre patio arrière, accès latéraux et espaces extérieurs sécuritaires malgré l’accumulation.',
      },
      {
        index: '03.',
        title: 'Allées et marches',
        description:
          'Chemins avant, escaliers et accès boîte aux lettres dégagés jusqu’au sol pour vos visiteurs et livraisons.',
      },
    ],
    pricingTitle: 'Tarifs Simples et Justes',
    pricingSubtitle:
      'Vous payez uniquement selon la taille de votre terrain et la neige réellement tombée.',
    plan1Title: 'À la visite',
    plan1Desc:
      'Idéal si vous avez besoin d’aide lors de grosses bordées ou de journées chargées.',
    plan1PriceValue: '15 $',
    plan1PriceUnit: 'de base · petite entrée',
    plan1Bullets: [
      'Prix de base de 15 $ pour une petite entrée sous neige légère',
      'Tarif ajusté équitablement selon la taille de l’entrée et du patio',
      'Ajusté selon les accumulations importantes ou lourdes',
      'Sans engagement — écrivez-moi quand vous en avez besoin',
    ],
    plan1Btn: 'Réserver une visite',
    plan2Kicker: 'Rabais de 15 % inclus',
    plan2Title: 'Couverture Saisonnière',
    plan2Desc:
      'Déneigement automatique tout l’hiver sans payer un forfait rigide durant les semaines sèches.',
    plan2PriceValue: '15 % de rabais',
    plan2PriceUnit: '/ à chaque passage',
    plan2Bullets: [
      'Déneigé en 1 à 2 jours après chaque chute de neige',
      'Inclut entrées, patios et allées',
      'Prix flexible par visite selon le travail effectué',
      'Rabais de 15 % appliqué automatiquement à chaque visite',
    ],
    plan2Btn: 'Priorité saisonnière',
    estTitle: 'Estimateur Rapide',
    estSubtitle:
      'Obtenez un aperçu du coût selon votre propriété et la quantité de neige.',
    estSizeLabel: 'Taille de la propriété',
    estSizeSmall: 'Petite entrée (15 $ de base)',
    estSizeMed: 'Moyenne (Entrée 2 voitures)',
    estSizeLarge: 'Grande (Entrée large ou longue)',
    estPatioLabel: 'Ajouter un patio ou des marches ?',
    estPatioNo: 'Pas de patio supplémentaire',
    estPatioYes: 'Oui, inclure patio et marches latérales',
    estSnowLabel: 'Quantité de neige',
    estSnowLight: 'Légère (moins de 10 cm / 4 po)',
    estSnowMod: 'Modérée (10–20 cm / 4–8 po)',
    estSnowHeavy: 'Abondante / lourde (20+ cm / neige tassée)',
    estToggleTitle: 'Appliquer le rabais saisonnier de 15 %',
    estToggleSub: 'Déneigé en 1 à 2 jours après la neige',
    estReferralLabel: 'Code de parrainage (facultatif)',
    estReferralPh: 'ex. VOISIN5',
    estReferralApplied: 'Rabais de parrainage de 5 % appliqué',
    estResultLabel: 'Coût estimé',
    estSavingsNote: 'Rabais saisonnier de 15 % inclus',
    estReferralNote: 'Rabais de parrainage de 5 % inclus',
    estStandardNote: 'Tarif ponctuel standard (15 $ de base)',
    estDisclaimer:
      'Le prix final est toujours confirmé équitablement selon le poids de la neige, les bancs de neige et le travail requis.',
    estCta: 'Demander cette soumission',
    contactTitle: 'Demander un déneigement',
    contactSubtitle:
      'Envoyez le formulaire directement — aucune connexion courriel requise — ou contactez-nous par téléphone ou courriel.',
    referralBannerTitle:
      'Programme de parrainage — Économisez 5 % sur tout déneigement',
    referralBannerDesc:
      'Vous avez un code de parrainage ? Entrez-le ci-dessous lors de votre demande pour obtenir 5 % de rabais. Après l’envoi de votre demande, vous recevrez aussi un code de 5 % à partager avec vos voisins.',
    directText: 'Texto',
    formNameLabel: 'Votre nom',
    formNamePh: 'Alex Martin',
    formPhoneLabel: 'Votre téléphone ou courriel',
    formPhonePh: '(438) 555-0123',
    formAddressLabel: 'Adresse / Quartier',
    formAddressPh: '123 rue des Érables',
    formPlanLabel: 'Type de service',
    formPlanSeasonal:
      'Forfait saisonnier (15 % de rabais à chaque visite, délai 1–2 jours)',
    formPlanOneTime:
      'Visite ponctuelle (À la visite, 15 $ de base pour petite entrée)',
    formReferralLabel: 'Code de parrainage (facultatif)',
    formReferralPh: 'ex. VOISIN5',
    formReferralHint:
      'Vous avez un code de parrainage d’un voisin ? Obtenez 5 % de rabais.',
    formNotesLabel: 'Détails (Taille de l’entrée, patio, code d’accès, etc.)',
    formNotesPh: 'Entrée double + patio arrière...',
    formSubmit: 'Envoyer la demande',
    formSubmitting: 'Envoi en cours...',
    errorNameRequired: 'Veuillez entrer votre nom.',
    errorContactRequired: 'Veuillez entrer votre numéro de téléphone ou courriel.',
    errorContactInvalid: 'Entrez un numéro de téléphone ou un courriel valide.',
    errorAddressRequired: 'Veuillez entrer votre adresse ou quartier.',
    errorReferralInvalid:
      'Le code de parrainage doit contenir de 3 à 24 lettres, chiffres, tirets ou soulignements.',
    errorSubmitFailed:
      'Impossible d’envoyer votre demande pour le moment. Veuillez réessayer ou communiquer directement avec nous.',
    msgSentDirect:
      'Demande envoyée directement à Snow Be Gone ! Aucune connexion requise — nous vous contacterons bientôt.',
    msgSavedWithFallback:
      'Votre demande a été enregistrée. Vous pouvez aussi appuyer ci-dessous pour envoyer une copie rapide par courriel si c’est urgent :',
    msgSmsBtn: 'Envoyer par texto',
    msgEmailBtn: 'Envoyer par courriel',
    msgCopyBtn: 'Copier le message',
    msgCopiedBtn: 'Copié dans le presse-papiers',
    yourReferralTitle: 'Votre code de parrainage de 5 % à partager',
    yourReferralDesc:
      'Partagez ce code avec vos voisins pour qu’ils obtiennent 5 % de rabais sur leur demande :',
    copyCodeBtn: 'Copier le code',
    copiedCodeBtn: 'Code copié',
    notePrefix: 'Propriété',
    notePatio: 'Patio',
    noteSnow: 'Neige',
    noteReferral: 'Parrainage',
    noteEst: 'Fourchette estimée',
    msgIntro: 'Bonjour ! J’aimerais demander un déneigement.',
    msgName: 'Nom',
    msgContact: 'Contact',
    msgAddress: 'Adresse',
    msgPlan: 'Forfait',
    msgReferral: 'Code de parrainage',
    msgDetails: 'Détails',
    msgSubjectPrefix: 'Demande de déneigement',
    footerRights: 'Snow Be Gone',
  },
};
