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
  saltBadgeTitle: string;
  saltBadgeDesc: string;
  carAddonBannerTitle: string;
  carAddonBannerDesc: string;
  studentKicker: string;
  studentTitle: string;
  studentBody: string;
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
  pricingAddonsNote: string;
  estTitle: string;
  estSubtitle: string;
  estEstimationBadge: string;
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
  estCarToggleTitle: string;
  estCarToggleSub: string;
  estToggleTitle: string;
  estToggleSub: string;
  estReferralLabel: string;
  estReferralPh: string;
  estReferralApplied: string;
  estResultLabel: string;
  estSavingsNote: string;
  estReferralNote: string;
  estCarNote: string;
  estSaltNote: string;
  estStandardNote: string;
  estDisclaimer: string;
  estCta: string;
  contactTitle: string;
  contactSubtitle: string;
  referralBannerTitle: string;
  referralBannerDesc: string;
  contactDirectNote: string;
  directText: string;
  formNameLabel: string;
  formNamePh: string;
  formPhoneLabel: string;
  formPhonePh: string;
  formEmailLabel: string;
  formEmailPh: string;
  formEmailHint: string;
  formAddressLabel: string;
  formAddressPh: string;
  formPlanLabel: string;
  formPlanSeasonal: string;
  formPlanOneTime: string;
  formReferralLabel: string;
  formReferralPh: string;
  formReferralHint: string;
  formCarLabel: string;
  formCarSub: string;
  formNotesLabel: string;
  formNotesHint: string;
  formNotesPh: string;
  formDateLabel: string;
  formDateHint: string;
  formDateNone: string;
  formDateSelected: string;
  calPrevMonth: string;
  calNextMonth: string;
  calMonthSelectLabel: string;
  formChooseHourLabel: string;
  formChooseHourSub: string;
  timePriorNotice: string;
  timeDoneAtLabel: string;
  timeMultiHint: string;
  timeMorningHeader: string;
  timeMorningBadge: string;
  timeEarlyTag: string;
  timeDayHeader: string;
  timeDayBadge: string;
  timeSelectedNone: string;
  timeSelectedLabel: string;
  timeClearBtn: string;
  timeEarlyActiveWarning: string;
  formSubmit: string;
  formSubmitting: string;
  errorNameRequired: string;
  errorPhoneRequired: string;
  errorPhoneInvalid: string;
  errorEmailInvalid: string;
  errorAddressRequired: string;
  errorDateRequired: string;
  errorDateInvalid: string;
  errorTimeInvalid: string;
  errorReferralInvalid: string;
  errorSubmitFailed: string;
  msgSentDirect: string;
  msgSavedWithFallback: string;
  msgEmailBtn: string;
  msgCopyBtn: string;
  msgCopiedBtn: string;
  yourReferralTitle: string;
  yourReferralDesc: string;
  copyCodeBtn: string;
  copiedCodeBtn: string;
  notePrefix: string;
  notePatio: string;
  noteCar: string;
  noteSnow: string;
  noteReferral: string;
  noteEst: string;
  msgIntro: string;
  msgName: string;
  msgPhone: string;
  msgEmail: string;
  msgAddress: string;
  msgPlan: string;
  msgDate: string;
  msgTimeSlots: string;
  msgEarlyNoteLabel: string;
  msgEarlyNoteValue: string;
  msgCarLabel: string;
  msgCarYes: string;
  msgCarNo: string;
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
    heroKicker: 'Student-Run Neighborhood Hand-Shoveling',
    heroTitle: 'Fast, Honest Snow Shoveling—Without the Backache.',
    heroSubtitle:
      'From quick $20 small entrance clears (salt included on all shoveled areas) to whole-season coverage with a text check-in before every snowfall warning. Fair prices confirmed after seeing your property.',
    heroCtaPrimary: 'Request a Shoveling',
    heroCtaCall: 'Call (438) 813-3482',
    heroImageAlt:
      'Freshly hand-shoveled residential stone steps and cleared dark driveway framed by crisp winter snow',
    stat1Value: '$20',
    stat1Label: 'Small Entrance Base + Salt',
    stat2Value: '24 Hours',
    stat2Label: 'Reply Time',
    stat3Value: '15% Off',
    stat3Label: 'Every Seasonal Visit',
    servicesTitle: 'What We Clear',
    servicesSubtitle:
      'Hand-shoveled with care so your surfaces, borders, and steps stay clean, salted, and undamaged.',
    services: [
      {
        index: '01.',
        title: 'Driveways',
        description:
          'Single, double, or extended driveways cleared out cleanly so you can get in and out without getting stuck.',
      },
      {
        index: '02.',
        title: 'Walkways & Steps',
        description:
          'Front paths, stairs, and mailbox access shoveled down to the pavement to keep deliveries and guests safe.',
      },
      {
        index: '03.',
        title: 'Patios & Decks',
        description:
          'Keep your back patio, side entrances, and outdoor spaces accessible and safe from heavy snow buildup.',
      },
    ],
    saltBadgeTitle: 'De-Icing Salt Included on Shoveled Areas',
    saltBadgeDesc:
      'We apply de-icing salt across the walkways, steps, and driveways we shovel to help prevent refreezing—covered in the usual price at no extra fee.',
    carAddonBannerTitle: 'Need Your Car Unsnowed Too? (+$10–$20)',
    carAddonBannerDesc:
      'Add car snow clearing to your visit—price varies between $10 and $20 depending on vehicle size and snow depth.',
    studentKicker: 'Who We Are',
    studentTitle: 'Proudly Run by Local Students',
    studentBody:
      'Snow Be Gone is completely run by motivated neighborhood students working hard between classes to pay for school. When you hire us, you get polite, reliable, hand-shoveled service that cares for your property while directly supporting local students in your community.',
    pricingTitle: 'Simple, Fair Pricing',
    pricingSubtitle:
      'You only pay for the size of your property and how much snow actually fell—de-icing salt is always included.',
    plan1Title: 'Pay Per Job',
    plan1Desc:
      'Best if you only need help after heavy storms or occasional busy days.',
    plan1PriceValue: '$20',
    plan1PriceUnit: 'base · small entrance',
    plan1Bullets: [
      '$20 base price for a small entrance in light snow',
      'De-icing salt added to shoveled areas (included in the usual price)',
      'Optional car unsnowing available ($10–$20 extra depending)',
      'Adjusted fairly for property size and heavy snowfalls',
    ],
    plan1Btn: 'Book a One-Time Job',
    plan2Kicker: '15% Discount Applied',
    plan2Title: 'Whole-Season Coverage',
    plan2Desc:
      'Stay ready all winter without paying a rigid flat fee for dry weeks—you only pay when you tell us to come.',
    plan2PriceValue: '15% Off',
    plan2PriceUnit: '/ every shoveling',
    plan2Bullets: [
      'Priority access to time slots over other customers—you won’t have to fight for a spot, even on our busiest storm days',
      'Before every heavy snowfall, we send you a quick text message (and email if provided — optional) and show up automatically',
      'De-icing salt added to shoveled areas (included in the usual price)',
      'Covers driveways, walkways, and patios (optional car unsnowing available)',
      '15% discount automatically applied on every visit',
    ],
    plan2Btn: 'Get Seasonal Priority',
    pricingAddonsNote:
      'Optional morning slots (6:30 AM – 8:30 AM) carry a +$10 surcharge paid in cash.',
    estTitle: 'Quick Price Estimator',
    estSubtitle:
      'This calculator provides an estimation only—we will confirm and give you our final price after looking at your property to shovel.',
    estEstimationBadge: 'Estimation Only · Final Price Given After Inspection',
    estSizeLabel: 'Property Size',
    estSizeSmall: 'Small entrance',
    estSizeMed: 'Medium (1-car driveway)',
    estSizeLarge: 'Large (2-car driveway or more)',
    estPatioLabel: 'Add Patio / Extra Steps?',
    estPatioNo: 'No extra patio',
    estPatioYes: 'Yes, include patio & side steps',
    estSnowLabel: 'Snowfall Amount',
    estSnowLight: 'Light (under 10 cm / 4 in)',
    estSnowMod: 'Moderate (10–20 cm / 4–8 in)',
    estSnowHeavy: 'Heavy / Substantial (20+ cm / packed snow)',
    estCarToggleTitle: 'Unsnow My Car',
    estCarToggleSub: 'Optional add-on — exact price confirmed after inspection',
    estToggleTitle: 'Apply Whole-Season 15% Discount',
    estToggleSub: 'Priority slots + automatic text before every heavy snowfall',
    estReferralLabel: 'Referred By (Friend’s Name — Optional)',
    estReferralPh: 'e.g. Alex Martin',
    estReferralApplied: '25% referral discount preview applied',
    estResultLabel: 'Estimated Cost (Rough Guide)',
    estSavingsNote: 'Includes 15% Seasonal Discount',
    estReferralNote: 'Includes 25% Referral Discount',
    estCarNote: 'Includes Car Unsnowing (est.)',
    estSaltNote: 'De-icing salt on shoveled areas included',
    estStandardNote: 'Standard Pay-Per-Job Estimate',
    estDisclaimer:
      'Please note: the price shown here is only an estimation. We will give you our exact price after looking at the property, driveway layout, car snow depth, and snow conditions before starting.',
    estCta: 'Request This Estimate',
    contactTitle: 'Request a Shoveling',
    contactSubtitle:
      'Send your details straight to our inbox—no sign-in required. We respond within 24 hours.',
    referralBannerTitle: 'Referral Program — Get 25% Off Your Next Shoveling',
    referralBannerDesc:
      'Refer someone to Snow Be Gone! When they sign up and mention your name, you get 25% off your next shoveling. Were you referred by someone? Mention their name in the Details box below.',
    contactDirectNote:
      'Prefer not to fill out the form? Simply call, text, or send an email and we’ll book for you.',
    directText: 'Text Me',
    formNameLabel: 'Your Name',
    formNamePh: 'Alex Martin',
    formPhoneLabel: 'Phone Number (Required)',
    formPhonePh: '(438) 555-0123',
    formEmailLabel: 'Email Address (Optional)',
    formEmailPh: 'you@example.com',
    formEmailHint:
      'Optional — for seasonal coverage, we will also email you before snowfall warnings.',
    formAddressLabel: 'Street Address / Neighborhood',
    formAddressPh: '123 Maple Street',
    formPlanLabel: 'Service Type',
    formPlanSeasonal:
      'Whole-Season Plan (15% off · priority slots + pre-storm text)',
    formPlanOneTime:
      'One-Time Shoveling (Pay per job, $20 base for a small entrance)',
    formReferralLabel: 'Referred By — Name (Optional)',
    formReferralPh: 'e.g. Alex Martin',
    formReferralHint:
      'If someone referred you, put their name so they get 25% off their next shoveling.',
    formCarLabel: 'Also unsnow my car (+$10–$20 depending on snow)',
    formCarSub: 'Salt on shoveled areas is already covered in the usual price.',
    formNotesLabel:
      'Details (If you were referred by someone, please mention their name here!)',
    formNotesHint:
      'Also feel free to add driveway size, patio, car model, gate code, or special instructions.',
    formNotesPh:
      'Referred by [Name] · Double driveway + back patio + sedan in driveway...',
    formDateLabel: 'Preferred Shoveling Date',
    formDateHint: 'Pick the day you want us to come shovel the snow.',
    formDateNone: 'No date selected yet',
    formDateSelected: 'Selected day',
    calPrevMonth: 'Previous month',
    calNextMonth: 'Next month',
    calMonthSelectLabel: 'Month',
    formChooseHourLabel: 'Choose your hour (optional)',
    formChooseHourSub:
      'Check this box to open the time slot menu. Leave unchecked if any time works.',
    timePriorNotice:
      'The snow shoveling will be done prior to the selected hour (for example, it will be finished by 7:00 AM if you book 7:00 AM, or by 6:30 AM if you book 6:30 AM).',
    timeDoneAtLabel: 'The shoveling will be done at:',
    timeMultiHint:
      'You can choose more than one 30-minute slot—we will finish before one of the times you pick.',
    timeMorningHeader: 'Morning Slots (6:30 AM – 8:30 AM)',
    timeMorningBadge: 'All Morning Slots +$10 Cash',
    timeEarlyTag: '+$10 cash',
    timeDayHeader: 'Daytime & Evening (9:00 AM – 8:00 PM)',
    timeDayBadge: 'Standard Hours',
    timeSelectedNone: 'No specific hour selected (flexible)',
    timeSelectedLabel: 'Chosen times',
    timeClearBtn: 'Clear',
    timeEarlyActiveWarning:
      'Morning slots (6:30 AM – 8:30 AM) carry a +$10 surcharge (paid in cash, and we will confirm with you by phone).',
    formSubmit: 'Send Request',
    formSubmitting: 'Sending Request...',
    errorNameRequired: 'Please enter your name.',
    errorPhoneRequired: 'Please enter your phone number.',
    errorPhoneInvalid: 'Please enter a valid phone number (at least 7 digits).',
    errorEmailInvalid: 'Please enter a valid email address or leave it blank.',
    errorAddressRequired: 'Please enter your street address or neighborhood.',
    errorDateRequired: 'Please pick a day on the calendar when you want us to shovel.',
    errorDateInvalid: 'Please select today or an upcoming date.',
    errorTimeInvalid: 'One of the selected time slots is invalid.',
    errorReferralInvalid: 'Please enter at least 2 characters for the name.',
    errorSubmitFailed:
      'Could not send your request right now. Please try again or call (438) 813-3482.',
    msgSentDirect:
      'Request sent directly to Snow Be Gone! Expect a reply within 24 hours—no sign-in needed.',
    msgSavedWithFallback:
      'Automatic email delivery is currently unavailable on this mirror. Copy your request below or call (438) 813-3482:',
    msgEmailBtn: 'Open in Email App',
    msgCopyBtn: 'Copy Request Text',
    msgCopiedBtn: 'Copied to Clipboard',
    yourReferralTitle: 'Refer Neighbors & Save 25%',
    yourReferralDesc:
      'When someone signs up and mentions your name, you get 25% off your next shoveling! Reference ID:',
    copyCodeBtn: 'Copy Code',
    copiedCodeBtn: 'Code Copied',
    notePrefix: 'Property',
    notePatio: 'Patio',
    noteCar: 'Car unsnowing',
    noteSnow: 'Snowfall',
    noteReferral: 'Referred by',
    noteEst: 'Estimated range',
    msgIntro: "Hi! I'd like to request snow shoveling.",
    msgName: 'Name',
    msgPhone: 'Phone',
    msgEmail: 'Email',
    msgAddress: 'Address',
    msgPlan: 'Plan',
    msgDate: 'Preferred Date',
    msgTimeSlots: 'The shoveling will be done at (prior to)',
    msgEarlyNoteLabel: 'Morning Slot (6:30 AM – 8:30 AM)',
    msgEarlyNoteValue: '+$10 surcharge · Cash payment',
    msgCarLabel: 'Unsnow Car',
    msgCarYes: 'Yes (+$10–$20 depending)',
    msgCarNo: 'No',
    msgReferral: 'Referred By',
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
    heroKicker: 'Déneigement manuel par des étudiants du quartier',
    heroTitle: 'Déneigement Rapide et Honnête — Sans Mal de Dos.',
    heroSubtitle:
      'À partir de 20 $ de base pour une petite entrée (sel déglaçant inclus sur toutes les zones pelletées) jusqu’à la couverture saisonnière avec un texto avant chaque avertissement de neige. Prix exact confirmé sur place.',
    heroCtaPrimary: 'Demander un déneigement',
    heroCtaCall: 'Appeler (438) 813-3482',
    heroImageAlt:
      'Entrée résidentielle et marches en pierre fraîchement déneigées à la pelle par un matin d’hiver clair',
    stat1Value: '20 $',
    stat1Label: 'Base petite entrée + sel',
    stat2Value: '24 heures',
    stat2Label: 'Délai de réponse',
    stat3Value: '15 % de rabais',
    stat3Label: 'À chaque visite saisonnière',
    servicesTitle: 'Ce qu’on déneige',
    servicesSubtitle:
      'Déneigé à la pelle avec soin pour garder vos surfaces, bordures et marches propres, salées et intactes.',
    services: [
      {
        index: '01.',
        title: 'Entrées de garage',
        description:
          'Entrées simples, doubles ou longues dégagées proprement pour entrer et sortir sans rester pris.',
      },
      {
        index: '02.',
        title: 'Allées et marches',
        description:
          'Chemins avant, escaliers et accès boîte aux lettres dégagés jusqu’au sol pour vos visiteurs et livraisons.',
      },
      {
        index: '03.',
        title: 'Patios et balcons',
        description:
          'Gardez votre patio arrière, accès latéraux et espaces extérieurs sécuritaires malgré l’accumulation.',
      },
    ],
    saltBadgeTitle: 'Sel déglaçant inclus sur les zones déneigées',
    saltBadgeDesc:
      'Nous épandons du sel déglaçant sur les allées, marches et entrées pelletées pour limiter le verglas — compris dans le tarif habituel sans frais supplémentaires.',
    carAddonBannerTitle: 'Déneigement de votre voiture (+10 $ – 20 $)',
    carAddonBannerDesc:
      'Ajoutez le déneigement de votre véhicule à la visite — le tarif varie entre 10 $ et 20 $ selon la taille de l’auto et la quantité de neige.',
    studentKicker: 'Notre équipe',
    studentTitle: 'Une entreprise gérée par des étudiants locaux',
    studentBody:
      'Snow Be Gone est entièrement gérée par des étudiants motivés du quartier qui travaillent entre leurs cours pour financer leurs études. En réservant avec nous, vous profitez d’un service poli, ponctuel et minutieux à la pelle tout en soutenant directement des étudiants de votre communauté.',
    pricingTitle: 'Tarifs Simples et Justes',
    pricingSubtitle:
      'Vous payez uniquement selon la taille de votre terrain et la neige tombée — le sel déglaçant est toujours inclus.',
    plan1Title: 'À la visite',
    plan1Desc:
      'Idéal si vous avez besoin d’aide lors de grosses bordées ou de journées chargées.',
    plan1PriceValue: '20 $',
    plan1PriceUnit: 'de base · petite entrée',
    plan1Bullets: [
      'Prix de base de 20 $ pour une petite entrée sous neige légère',
      'Sel déglaçant appliqué sur les zones pelletées (inclus dans le prix habituel)',
      'Déneigement de voiture en option (+10 $ à 20 $ selon le véhicule)',
      'Tarif ajusté équitablement selon la taille et l’épaisseur de neige',
    ],
    plan1Btn: 'Réserver une visite',
    plan2Kicker: 'Rabais de 15 % inclus',
    plan2Title: 'Couverture Saisonnière',
    plan2Desc:
      'Restez prêt tout l’hiver sans payer un forfait rigide durant les semaines sèches — vous payez seulement quand vous confirmez notre passage.',
    plan2PriceValue: '15 % de rabais',
    plan2PriceUnit: '/ à chaque passage',
    plan2Bullets: [
      'Priorité sur les plages horaires par rapport aux autres clients — vous n’aurez jamais à courir après une place, même lors de nos journées les plus chargées',
      'Avant chaque forte chute de neige, nous vous envoyons un bref texto (et un courriel si fourni — facultatif) et nous passons automatiquement',
      'Sel déglaçant appliqué sur les zones pelletées (inclus dans le prix habituel)',
      'Inclut entrées, allées et patios (déneigement d’auto en option)',
      'Rabais de 15 % appliqué automatiquement à chaque visite',
    ],
    plan2Btn: 'Priorité saisonnière',
    pricingAddonsNote:
      'Les plages du matin (6 h 30 – 8 h 30) entraînent un supplément de +10 $ payable comptant.',
    estTitle: 'Estimateur Rapide',
    estSubtitle:
      'Ce calculateur donne seulement une estimation — nous vous donnerons notre prix exact après avoir vu la propriété à déneiger.',
    estEstimationBadge: 'Estimation seulement · Prix final après examen',
    estSizeLabel: 'Taille de la propriété',
    estSizeSmall: 'Petite entrée',
    estSizeMed: 'Moyenne (Entrée 1 voiture)',
    estSizeLarge: 'Grande (Entrée 2 voitures ou plus)',
    estPatioLabel: 'Ajouter un patio ou des marches ?',
    estPatioNo: 'Pas de patio supplémentaire',
    estPatioYes: 'Oui, inclure patio et marches latérales',
    estSnowLabel: 'Quantité de neige',
    estSnowLight: 'Légère (moins de 10 cm / 4 po)',
    estSnowMod: 'Modérée (10–20 cm / 4–8 po)',
    estSnowHeavy: 'Abondante / lourde (20+ cm / neige tassée)',
    estCarToggleTitle: 'Déneiger ma voiture',
    estCarToggleSub: 'Option ajoutée — prix exact confirmé après examen',
    estToggleTitle: 'Appliquer le rabais saisonnier de 15 %',
    estToggleSub: 'Priorité horaire + texto automatique avant chaque forte neige',
    estReferralLabel: 'Référé par (nom d’un ami — facultatif)',
    estReferralPh: 'ex. Alex Martin',
    estReferralApplied: 'Aperçu rabais de parrainage de 25 % appliqué',
    estResultLabel: 'Coût estimé (à titre indicatif)',
    estSavingsNote: 'Rabais saisonnier de 15 % inclus',
    estReferralNote: 'Rabais de parrainage de 25 % inclus',
    estCarNote: 'Déneigement d’auto inclus (est.)',
    estSaltNote: 'Sel déglaçant sur les zones pelletées inclus',
    estStandardNote: 'Estimation ponctuelle standard',
    estDisclaimer:
      'Attention : le montant affiché est uniquement une estimation. Nous vous confirmerons notre prix exact après avoir vu la propriété, l’accès, le véhicule et la neige réelle.',
    estCta: 'Demander cette estimation',
    contactTitle: 'Demander un déneigement',
    contactSubtitle:
      'Envoyez vos informations directement à notre boîte courriel — aucune connexion requise. Réponse en moins de 24 heures.',
    referralBannerTitle:
      'Programme de parrainage — 25 % de rabais sur votre prochain déneigement',
    referralBannerDesc:
      'Référez quelqu’un à Snow Be Gone ! Lorsqu’il s’inscrit et mentionne votre nom, vous obtenez 25 % de rabais sur votre prochain déneigement. Vous avez été référé par quelqu’un ? Écrivez son nom dans la section Détails ci-dessous.',
    contactDirectNote:
      'Vous préférez ne pas remplir le formulaire ? Appelez-nous, envoyez un texto ou un courriel et nous réserverons pour vous.',
    directText: 'Texto',
    formNameLabel: 'Votre nom',
    formNamePh: 'Alex Martin',
    formPhoneLabel: 'Numéro de téléphone (obligatoire)',
    formPhonePh: '(438) 555-0123',
    formEmailLabel: 'Adresse courriel (facultatif)',
    formEmailPh: 'vous@exemple.com',
    formEmailHint:
      'Facultatif — pour le forfait saisonnier, nous vous écrirons aussi par courriel avant les alertes de neige.',
    formAddressLabel: 'Adresse / Quartier',
    formAddressPh: '123 rue des Érables',
    formPlanLabel: 'Type de service',
    formPlanSeasonal:
      'Forfait saisonnier (15 % de rabais · priorité + texto avant chaque forte neige)',
    formPlanOneTime:
      'Visite ponctuelle (À la visite, 20 $ de base pour petite entrée)',
    formReferralLabel: 'Référé par — Nom (facultatif)',
    formReferralPh: 'ex. Alex Martin',
    formReferralHint:
      'Si quelqu’un vous a référé, inscrivez son nom pour qu’il obtienne 25 % sur son prochain passage.',
    formCarLabel: 'Déneiger aussi ma voiture (+10 $ à 20 $ selon)',
    formCarSub: 'Le sel sur les zones pelletées est déjà compris dans le prix habituel.',
    formNotesLabel:
      'Détails (Si vous avez été référé par quelqu’un, écrivez son nom ici !)',
    formNotesHint:
      'Ajoutez aussi la taille de l’entrée, patio, modèle d’auto, code d’accès ou instructions spéciales.',
    formNotesPh:
      'Référé par [Nom] · Entrée double + patio arrière + voiture dans l’allée...',
    formDateLabel: 'Date souhaitée pour le déneigement',
    formDateHint: 'Choisissez le jour où vous souhaitez que nous passions pelleter.',
    formDateNone: 'Aucune date choisie',
    formDateSelected: 'Date choisie',
    calPrevMonth: 'Mois précédent',
    calNextMonth: 'Mois suivant',
    calMonthSelectLabel: 'Mois',
    formChooseHourLabel: 'Choisir votre heure (facultatif)',
    formChooseHourSub:
      'Cochez cette case pour ouvrir le menu des heures. Laissez décoché si n’importe quelle heure convient.',
    timePriorNotice:
      'Le déneigement sera terminé avant l’heure choisie (par exemple, ce sera fini pour 7 h 00 si vous réservez 7 h 00, ou pour 6 h 30 si vous réservez 6 h 30).',
    timeDoneAtLabel: 'Le déneigement sera fait à :',
    timeMultiHint:
      'Vous pouvez choisir plusieurs plages de 30 minutes — nous terminerons avant l’une des heures choisies.',
    timeMorningHeader: 'Plages du matin (6 h 30 – 8 h 30)',
    timeMorningBadge: 'Toutes les plages +10 $ comptant',
    timeEarlyTag: '+10 $ comptant',
    timeDayHeader: 'Jour et soir (9 h 00 – 20 h 00)',
    timeDayBadge: 'Tarif habituel',
    timeSelectedNone: 'Aucune heure précise choisie (flexible)',
    timeSelectedLabel: 'Heures choisies',
    timeClearBtn: 'Effacer',
    timeEarlyActiveWarning:
      'Les plages du matin (6 h 30 – 8 h 30) entraînent un supplément de +10 $ payable comptant (confirmé par téléphone).',
    formSubmit: 'Envoyer la demande',
    formSubmitting: 'Envoi en cours...',
    errorNameRequired: 'Veuillez entrer votre nom.',
    errorPhoneRequired: 'Veuillez entrer votre numéro de téléphone.',
    errorPhoneInvalid: 'Entrez un numéro de téléphone valide (au moins 7 chiffres).',
    errorEmailInvalid: 'Entrez une adresse courriel valide ou laissez ce champ vide.',
    errorAddressRequired: 'Veuillez entrer votre adresse ou quartier.',
    errorDateRequired:
      'Veuillez choisir une date dans le calendrier pour le passage.',
    errorDateInvalid: 'Veuillez choisir aujourd’hui ou une date à venir.',
    errorTimeInvalid: 'Une des plages horaires sélectionnées est invalide.',
    errorReferralInvalid: 'Veuillez entrer au moins 2 caractères pour le nom.',
    errorSubmitFailed:
      'Impossible d’envoyer votre demande pour le moment. Veuillez réessayer ou appeler au (438) 813-3482.',
    msgSentDirect:
      'Demande envoyée directement à Snow Be Gone ! Réponse prévue dans les 24 heures — aucune connexion requise.',
    msgSavedWithFallback:
      'L’envoi automatique n’est pas disponible sur ce miroir. Copiez votre demande ci-dessous ou appelez au (438) 813-3482 :',
    msgEmailBtn: 'Ouvrir dans l’app courriel',
    msgCopyBtn: 'Copier le message',
    msgCopiedBtn: 'Copié dans le presse-papiers',
    yourReferralTitle: 'Référez vos voisins — 25 % de rabais',
    yourReferralDesc:
      'Lorsque quelqu’un s’inscrit et mentionne votre nom, vous obtenez 25 % de rabais sur votre prochain déneigement ! Code de référence :',
    copyCodeBtn: 'Copier le code',
    copiedCodeBtn: 'Code copié',
    notePrefix: 'Propriété',
    notePatio: 'Patio',
    noteCar: 'Déneigement auto',
    noteSnow: 'Neige',
    noteReferral: 'Référé par',
    noteEst: 'Fourchette estimée',
    msgIntro: 'Bonjour ! J’aimerais demander un déneigement.',
    msgName: 'Nom',
    msgPhone: 'Téléphone',
    msgEmail: 'Courriel',
    msgAddress: 'Adresse',
    msgPlan: 'Forfait',
    msgDate: 'Date souhaitée',
    msgTimeSlots: 'Le déneigement sera fait à (terminé avant)',
    msgEarlyNoteLabel: 'Plage du matin (6 h 30 – 8 h 30)',
    msgEarlyNoteValue: 'Supplément +10 $ · Paiement comptant',
    msgCarLabel: 'Déneigement d’auto',
    msgCarYes: 'Oui (+10 $ – 20 $ selon la neige)',
    msgCarNo: 'Non',
    msgReferral: 'Référé par',
    msgDetails: 'Détails',
    msgSubjectPrefix: 'Demande de déneigement',
    footerRights: 'Snow Be Gone',
  },
};
