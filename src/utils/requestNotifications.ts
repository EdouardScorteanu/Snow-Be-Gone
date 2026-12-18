import {
  buildBookingMessage,
  formatTimeSlot,
  generateShareableReferralCode,
  hasEarlyMorningSelection,
  normalizeReferralCode,
  sortTimeSlots,
  validateBookingForm,
  type BookingFormValues,
  type Language,
  type PlanType,
} from './pricing.ts';

export interface IncomingRequestPayload {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  address?: unknown;
  planType?: unknown;
  preferredDate?: unknown;
  preferredTimeSlots?: unknown;
  includeCarClearing?: unknown;
  referralCode?: unknown;
  notes?: unknown;
  lang?: unknown;
}

export interface SanitizedRequest {
  id: string;
  createdAt: string;
  lang: Language;
  values: BookingFormValues;
  hasEarlyMorning: boolean;
  shareableReferralCode: string;
  subject: string;
  textBody: string;
  htmlBody: string;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function asBoundedString(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function asTimeSlotsArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  const rawStrings = val
    .filter((item): item is string => typeof item === 'string')
    .slice(0, 40)
    .map((s) => s.trim().slice(0, 10))
    .filter(Boolean);
  return Array.from(new Set(rawStrings));
}

export function parseAndValidateRequest(
  raw: IncomingRequestPayload,
  todayIso?: string,
): { ok: true; data: SanitizedRequest } | { ok: false; errors: Record<string, string> } {
  const lang: Language = raw.lang === 'fr' ? 'fr' : 'en';
  const planType: PlanType = raw.planType === 'one-time' ? 'one-time' : 'seasonal';

  const rawSlots = asTimeSlotsArray(raw.preferredTimeSlots);
  const values: BookingFormValues = {
    name: asBoundedString(raw.name, 120),
    phone: asBoundedString(raw.phone, 40),
    email: asBoundedString(raw.email, 160),
    address: asBoundedString(raw.address, 240),
    planType,
    preferredDate: asBoundedString(raw.preferredDate, 20),
    preferredTimeSlots: rawSlots,
    includeCarClearing: raw.includeCarClearing === true,
    referralCode: normalizeReferralCode(asBoundedString(raw.referralCode, 60)),
    notes: asBoundedString(raw.notes, 1000),
  };

  const validation = validateBookingForm(values, todayIso);
  if (Object.keys(validation).length > 0) {
    return { ok: false, errors: validation as Record<string, string> };
  }

  values.preferredTimeSlots = sortTimeSlots(values.preferredTimeSlots);
  const hasEarlyMorning = hasEarlyMorningSelection(values.preferredTimeSlots);
  const formattedSlots = values.preferredTimeSlots.map((slot) =>
    formatTimeSlot(slot, lang),
  );

  const planDisplay =
    lang === 'fr'
      ? planType === 'seasonal'
        ? 'Forfait saisonnier (15 % de rabais, priorité horaire + texto automatique avant chaque forte neige)'
        : 'Visite ponctuelle (20 $ de base)'
      : planType === 'seasonal'
        ? 'Whole-Season Plan (15% off, priority time slots + automatic text before every heavy snowfall)'
        : 'One-Time Shoveling ($20 base)';

  const labels =
    lang === 'fr'
      ? {
          intro: 'Nouvelle demande Snow Be Gone :',
          nameLabel: 'Nom',
          phoneLabel: 'Téléphone',
          emailLabel: 'Courriel',
          addressLabel: 'Adresse',
          planLabel: 'Forfait',
          dateLabel: 'Date souhaitée',
          timeSlotsLabel: 'Le déneigement sera fait avant (plages choisies)',
          earlyNoteLabel: 'Plage du matin (6 h 30 – 8 h 30)',
          earlyNoteValue: 'Supplément +10 $ · Paiement comptant',
          carLabel: 'Déneigement d’auto',
          carYes: 'Oui (+10 $ – 20 $ selon la neige)',
          carNo: 'Non',
          referralLabel: 'Référé par',
          detailsLabel: 'Détails',
          subjectPrefix: 'Demande de déneigement',
        }
      : {
          intro: 'New Snow Be Gone request:',
          nameLabel: 'Name',
          phoneLabel: 'Phone',
          emailLabel: 'Email',
          addressLabel: 'Address',
          planLabel: 'Plan',
          dateLabel: 'Preferred Shoveling Date',
          timeSlotsLabel: 'The shoveling will be done at (completed prior to)',
          earlyNoteLabel: 'Morning Slot (6:30 AM – 8:30 AM)',
          earlyNoteValue: '+$10 surcharge · Cash payment',
          carLabel: 'Unsnow Car',
          carYes: 'Yes (+$10–$20 depending)',
          carNo: 'No',
          referralLabel: 'Referred By',
          detailsLabel: 'Details',
          subjectPrefix: 'Snow Shoveling Request',
        };

  const shareableReferralCode = generateShareableReferralCode(
    values.name,
    values.address,
  );
  const textBody = `${buildBookingMessage(
    values,
    planDisplay,
    labels,
    formattedSlots,
  )}\n${
    lang === 'fr' ? 'Sel déglaçant inclus' : 'De-icing salt'
  }: ${
    lang === 'fr'
      ? 'Inclus dans le prix habituel'
      : 'Included in usual price'
  }`;

  const subject = `${labels.subjectPrefix} - ${values.address} (${values.preferredDate})`;

  const htmlRows: [string, string][] = [
    [labels.nameLabel, values.name],
    [labels.phoneLabel, values.phone],
  ];
  if (values.email) {
    htmlRows.push([labels.emailLabel, values.email]);
  }
  htmlRows.push(
    [labels.addressLabel, values.address],
    [labels.planLabel, planDisplay],
    [labels.dateLabel, values.preferredDate],
    [
      labels.timeSlotsLabel,
      formattedSlots.length > 0
        ? formattedSlots.join(', ')
        : lang === 'fr'
          ? 'Flexible (aucune heure précise)'
          : 'Flexible (no specific hour selected)',
    ],
  );
  if (hasEarlyMorning) {
    htmlRows.push([labels.earlyNoteLabel, labels.earlyNoteValue]);
  }
  htmlRows.push([
    labels.carLabel,
    values.includeCarClearing ? labels.carYes : labels.carNo,
  ]);
  if (values.referralCode) {
    htmlRows.push([
      labels.referralLabel,
      `${values.referralCode} (${
        lang === 'fr'
          ? 'Parrain obtient 25 % au prochain déneigement'
          : 'Referrer earns 25% off next shoveling'
      })`,
    ]);
  }
  if (values.notes) {
    htmlRows.push([labels.detailsLabel, values.notes]);
  }

  const htmlBody = [
    `<div style="font-family:sans-serif;max-width:560px;color:#0c2340">`,
    `<h2 style="margin:0 0 12px;color:#0c2747">${escapeHtml(subject)}</h2>`,
    `<table style="width:100%;border-collapse:collapse;border:1px solid #d5e3f2">`,
    ...htmlRows.map(
      ([k, v]) =>
        `<tr><th style="text-align:left;padding:8px 12px;background:#eef6fd;border-bottom:1px solid #d5e3f2;width:36%">${escapeHtml(
          k,
        )}</th><td style="padding:8px 12px;border-bottom:1px solid #d5e3f2">${escapeHtml(
          v,
        )}</td></tr>`,
    ),
    `</table>`,
    `</div>`,
  ].join('');

  const id = `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  return {
    ok: true,
    data: {
      id,
      createdAt: new Date().toISOString(),
      lang,
      values,
      hasEarlyMorning,
      shareableReferralCode,
      subject,
      textBody,
      htmlBody,
    },
  };
}
