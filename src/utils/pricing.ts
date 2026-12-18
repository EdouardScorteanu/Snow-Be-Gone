export type Language = 'en' | 'fr';
export type PropertySize = 'small' | 'medium' | 'large';
export type SnowfallLevel = 'light' | 'moderate' | 'heavy';
export type PlanType = 'seasonal' | 'one-time';

export const BASE_PRICE_CAD = 20;
export const SEASONAL_DISCOUNT_RATE = 0.15;
export const REFERRAL_DISCOUNT_RATE = 0.25;
export const CAR_CLEARING_MIN_PRICE = 10;
export const CAR_CLEARING_MAX_PRICE = 20;
export const EARLY_MORNING_SURCHARGE = 10;
export const EARLY_MORNING_CUTOFF = '09:00';

export const MORNING_TIME_SLOTS = [
  '06:30',
  '07:00',
  '07:30',
  '08:00',
  '08:30',
] as const;

export const EARLY_TIME_SLOTS = MORNING_TIME_SLOTS;

export const DAYTIME_TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
] as const;

export const ALL_TIME_SLOTS = [...MORNING_TIME_SLOTS, ...DAYTIME_TIME_SLOTS] as const;
const VALID_TIME_SLOT_SET = new Set<string>(ALL_TIME_SLOTS);
const MORNING_TIME_SLOT_SET = new Set<string>(MORNING_TIME_SLOTS);

export function isValidTimeSlot(slot: string): boolean {
  return VALID_TIME_SLOT_SET.has(slot.trim());
}

export function isEarlyMorningSlot(slot: string): boolean {
  return MORNING_TIME_SLOT_SET.has(slot.trim());
}

export function hasEarlyMorningSelection(slots: readonly string[]): boolean {
  return slots.some(isEarlyMorningSlot);
}

export function sortTimeSlots(slots: readonly string[]): string[] {
  const unique = Array.from(
    new Set(slots.map((s) => s.trim()).filter(isValidTimeSlot)),
  );
  return unique.sort();
}

export function formatTimeSlot(slot: string, lang: Language): string {
  const match = /^(\d{2}):(\d{2})$/.exec(slot.trim());
  if (!match) return slot;
  const hour24 = Number(match[1]);
  const minute = match[2];
  if (lang === 'fr') {
    return `${hour24} h ${minute}`;
  }
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${minute} ${period}`;
}

export const ESTIMATE_BASE_SMALL = 15;

export const PROPERTY_SIZE_ADDONS: Record<PropertySize, number> = {
  small: 0,
  medium: 5,
  large: 10,
};

export const PATIO_ADDON_PRICE = 10;
export const CAR_CLEARING_ADDON_PRICE = 10;

export const SNOWFALL_ADDONS: Record<SnowfallLevel, number> = {
  light: 0,
  moderate: 5,
  heavy: 10,
};

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidScheduledDate(
  dateStr: string,
  todayIso: string = getTodayIsoDate(),
): boolean {
  const trimmed = dateStr.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return false;
  }

  return trimmed >= todayIso;
}

export function normalizeReferralCode(code: string): string {
  return code.trim().replace(/\s+/g, ' ');
}

export function isReferralCodeValid(code: string): boolean {
  const normalized = normalizeReferralCode(code);
  if (!normalized) return false;
  return normalized.length >= 2 && normalized.length <= 60;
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
  return `${prefix}-${suffix}25`;
}

export interface EstimateInput {
  size: PropertySize;
  includePatio: boolean;
  includeCar?: boolean;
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
  const sizeAddon = PROPERTY_SIZE_ADDONS[input.size];
  const patioAddon = input.includePatio ? PATIO_ADDON_PRICE : 0;
  const snowfallAddon = SNOWFALL_ADDONS[input.snowfall];
  const carAddon = input.includeCar ? CAR_CLEARING_ADDON_PRICE : 0;
  const normalizedReferralCode = normalizeReferralCode(input.referralCode ?? '');
  const hasReferralDiscount = isReferralCodeValid(normalizedReferralCode);

  const rawTotal =
    ESTIMATE_BASE_SMALL + sizeAddon + patioAddon + snowfallAddon + carAddon;

  let combinedFactor = 1;
  if (input.isSeasonal) {
    combinedFactor *= 1 - SEASONAL_DISCOUNT_RATE;
  }
  if (hasReferralDiscount) {
    combinedFactor *= 1 - REFERRAL_DISCOUNT_RATE;
  }

  const floor = Math.round(ESTIMATE_BASE_SMALL * combinedFactor);
  const estimated = Math.max(floor, Math.round(rawTotal * combinedFactor));

  return {
    low: estimated,
    high: estimated,
    floor,
    discountRate: 1 - combinedFactor,
    hasReferralDiscount,
    normalizedReferralCode,
  };
}

export function formatPriceRange(low: number, high: number, lang: Language): string {
  if (low === high) {
    return lang === 'fr' ? `${low} $` : `$${low}`;
  }
  if (lang === 'fr') {
    return `${low} $ – ${high} $`;
  }
  return `$${low} – $${high}`;
}

export interface BookingFormValues {
  name: string;
  phone: string;
  email?: string;
  address: string;
  planType: PlanType;
  preferredDate: string;
  preferredTimeSlots: string[];
  includeCarClearing?: boolean;
  referralCode?: string;
  notes: string;
}

export interface BookingValidationErrors {
  name?: 'required';
  phone?: 'required' | 'invalid';
  email?: 'invalid';
  address?: 'required';
  preferredDate?: 'required' | 'invalid';
  preferredTimeSlots?: 'invalid';
  referralCode?: 'invalid';
}

export function validateBookingForm(
  values: BookingFormValues,
  todayIso: string = getTodayIsoDate(),
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!values.name.trim()) {
    errors.name = 'required';
  }

  const phone = values.phone.trim();
  if (!phone) {
    errors.phone = 'required';
  } else {
    const digitsCount = phone.replace(/\D/g, '').length;
    if (digitsCount < 7) {
      errors.phone = 'invalid';
    }
  }

  const email = (values.email ?? '').trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'invalid';
  }

  if (!values.address.trim()) {
    errors.address = 'required';
  }

  const dateVal = values.preferredDate.trim();
  if (!dateVal) {
    errors.preferredDate = 'required';
  } else if (!isValidScheduledDate(dateVal, todayIso)) {
    errors.preferredDate = 'invalid';
  }

  const rawSlots = Array.isArray(values.preferredTimeSlots)
    ? values.preferredTimeSlots
    : [];
  const trimmedSlots = rawSlots.map((s) => s.trim()).filter(Boolean);
  if (trimmedSlots.length > 0 && !trimmedSlots.every(isValidTimeSlot)) {
    errors.preferredTimeSlots = 'invalid';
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
  phoneLabel: string;
  emailLabel: string;
  addressLabel: string;
  planLabel: string;
  dateLabel: string;
  timeSlotsLabel: string;
  earlyNoteLabel: string;
  earlyNoteValue: string;
  carLabel: string;
  carYes: string;
  carNo: string;
  referralLabel: string;
  detailsLabel: string;
  subjectPrefix: string;
}

export function buildBookingMessage(
  values: BookingFormValues,
  planDisplayText: string,
  labels: MessageLabels,
  formattedTimeSlots: string[],
): string {
  const lines = [
    labels.intro,
    '',
    `${labels.nameLabel}: ${values.name.trim()}`,
    `${labels.phoneLabel}: ${values.phone.trim()}`,
  ];

  const trimmedEmail = (values.email ?? '').trim();
  if (trimmedEmail) {
    lines.push(`${labels.emailLabel}: ${trimmedEmail}`);
  }

  lines.push(
    `${labels.addressLabel}: ${values.address.trim()}`,
    `${labels.planLabel}: ${planDisplayText}`,
    `${labels.dateLabel}: ${values.preferredDate.trim()}`,
  );

  if (formattedTimeSlots.length > 0) {
    lines.push(`${labels.timeSlotsLabel}: ${formattedTimeSlots.join(', ')}`);
  }

  if (hasEarlyMorningSelection(values.preferredTimeSlots)) {
    lines.push(`${labels.earlyNoteLabel}: ${labels.earlyNoteValue}`);
  }

  lines.push(
    `${labels.carLabel}: ${values.includeCarClearing ? labels.carYes : labels.carNo}`,
  );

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
