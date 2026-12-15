export type Language = 'en' | 'fr';
export type PropertySize = 'small' | 'medium' | 'large';
export type SnowfallLevel = 'light' | 'moderate' | 'heavy';
export type PlanType = 'seasonal' | 'one-time';

export const BASE_PRICE_CAD = 15;
export const SEASONAL_DISCOUNT_RATE = 0.15;
export const REFERRAL_DISCOUNT_RATE = 0.05;

export const PROPERTY_SIZE_PRICES: Record<PropertySize, number> = {
  small: BASE_PRICE_CAD,
  medium: 35,
  large: 55,
};

export const PATIO_ADDON_PRICE = 15;

export const SNOWFALL_MULTIPLIERS: Record<SnowfallLevel, number> = {
  light: 1,
  moderate: 1.35,
  heavy: 1.8,
};

export function normalizeReferralCode(code: string): string {
  return code.trim().toUpperCase();
}

export function isReferralCodeValid(code: string): boolean {
  const normalized = normalizeReferralCode(code);
  if (!normalized) return false;
  return /^[A-Z0-9_-]{3,24}$/.test(normalized);
}

export function generateShareableReferralCode(name: string, address: string): string {
  const letters = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z]/g, '')
    .toUpperCase()
    .slice(0, 4);
  const prefix = letters.length >= 2 ? letters : 'SNOW';

  const seed = `${name.trim().toLowerCase()}|${address.trim().toLowerCase()}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const suffix = (100 + (hash % 900)).toString();
  return `${prefix}-${suffix}5`;
}

export interface EstimateInput {
  size: PropertySize;
  includePatio: boolean;
  snowfall: SnowfallLevel;
  isSeasonal: boolean;
  referralCode?: string;
}

export interface EstimateResult {
  low: number;
  high: number;
  floor: number;
  discountRate: number;
  hasReferralDiscount: boolean;
  normalizedReferralCode: string;
}

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const sizeBase = PROPERTY_SIZE_PRICES[input.size];
  const patioAddon = input.includePatio ? PATIO_ADDON_PRICE : 0;
  const multiplier = SNOWFALL_MULTIPLIERS[input.snowfall];
  const normalizedReferralCode = normalizeReferralCode(input.referralCode ?? '');
  const hasReferralDiscount = isReferralCodeValid(normalizedReferralCode);

  const base = sizeBase + patioAddon;
  let low = base * multiplier;
  let high = low + (multiplier > 1.2 ? 15 : 5);

  let combinedFactor = 1;
  if (input.isSeasonal) {
    combinedFactor *= 1 - SEASONAL_DISCOUNT_RATE;
  }
  if (hasReferralDiscount) {
    combinedFactor *= 1 - REFERRAL_DISCOUNT_RATE;
  }

  low *= combinedFactor;
  high *= combinedFactor;

  const floor = Math.round(BASE_PRICE_CAD * combinedFactor);
  const roundedLow = Math.max(floor, Math.round(low));
  const roundedHigh = Math.max(roundedLow, Math.round(high));

  return {
    low: roundedLow,
    high: roundedHigh,
    floor,
    discountRate: 1 - combinedFactor,
    hasReferralDiscount,
    normalizedReferralCode,
  };
}

export function formatPriceRange(low: number, high: number, lang: Language): string {
  if (lang === 'fr') {
    return `${low} $ – ${high} $`;
  }
  return `$${low} – $${high}`;
}

export interface BookingFormValues {
  name: string;
  contact: string;
  address: string;
  planType: PlanType;
  referralCode?: string;
  notes: string;
}

export interface BookingValidationErrors {
  name?: 'required';
  contact?: 'required' | 'invalid';
  address?: 'required';
  referralCode?: 'invalid';
}

export function validateBookingForm(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!values.name.trim()) {
    errors.name = 'required';
  }

  const contact = values.contact.trim();
  if (!contact) {
    errors.contact = 'required';
  } else {
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const digitsCount = contact.replace(/\D/g, '').length;
    const looksLikePhone = digitsCount >= 7;
    if (!looksLikeEmail && !looksLikePhone) {
      errors.contact = 'invalid';
    }
  }

  if (!values.address.trim()) {
    errors.address = 'required';
  }

  const trimmedReferral = (values.referralCode ?? '').trim();
  if (trimmedReferral && !isReferralCodeValid(trimmedReferral)) {
    errors.referralCode = 'invalid';
  }

  return errors;
}

export interface MessageLabels {
  intro: string;
  nameLabel: string;
  contactLabel: string;
  addressLabel: string;
  planLabel: string;
  referralLabel: string;
  detailsLabel: string;
  subjectPrefix: string;
}

export function buildBookingMessage(
  values: BookingFormValues,
  planDisplayText: string,
  labels: MessageLabels,
): string {
  const lines = [
    labels.intro,
    '',
    `${labels.nameLabel}: ${values.name.trim()}`,
    `${labels.contactLabel}: ${values.contact.trim()}`,
    `${labels.addressLabel}: ${values.address.trim()}`,
    `${labels.planLabel}: ${planDisplayText}`,
  ];

  const normalizedReferral = normalizeReferralCode(values.referralCode ?? '');
  if (normalizedReferral) {
    lines.push(`${labels.referralLabel}: ${normalizedReferral}`);
  }

  const trimmedNotes = values.notes.trim();
  if (trimmedNotes) {
    lines.push(`${labels.detailsLabel}: ${trimmedNotes}`);
  }

  return lines.join('\n');
}

export function buildSmsHref(phoneUri: string, message: string): string {
  return `sms:${phoneUri}?&body=${encodeURIComponent(message)}`;
}

export function buildEmailHref(
  emailAddress: string,
  subjectPrefix: string,
  address: string,
  message: string,
): string {
  const subject = `${subjectPrefix} - ${address.trim()}`;
  return `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
