import {
  buildBookingMessage,
  generateShareableReferralCode,
  normalizeReferralCode,
  validateBookingForm,
  type BookingFormValues,
  type Language,
  type PlanType,
} from './pricing.ts';

export interface IncomingRequestPayload {
  name?: unknown;
  contact?: unknown;
  address?: unknown;
  planType?: unknown;
  referralCode?: unknown;
  notes?: unknown;
  lang?: unknown;
}

export interface SanitizedRequest {
  id: string;
  createdAt: string;
  lang: Language;
  values: BookingFormValues;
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

export function parseAndValidateRequest(
  raw: IncomingRequestPayload,
): { ok: true; data: SanitizedRequest } | { ok: false; errors: Record<string, string> } {
  const lang: Language = raw.lang === 'fr' ? 'fr' : 'en';
  const planType: PlanType = raw.planType === 'one-time' ? 'one-time' : 'seasonal';

  const values: BookingFormValues = {
    name: asBoundedString(raw.name, 120),
    contact: asBoundedString(raw.contact, 160),
    address: asBoundedString(raw.address, 240),
    planType,
    referralCode: normalizeReferralCode(asBoundedString(raw.referralCode, 24)),
    notes: asBoundedString(raw.notes, 1000),
  };

  const validation = validateBookingForm(values);
  if (Object.keys(validation).length > 0) {
    return { ok: false, errors: validation as Record<string, string> };
  }

  const planDisplay =
    lang === 'fr'
      ? planType === 'seasonal'
        ? 'Forfait saisonnier (15 % de rabais, délai 1–2 jours)'
        : 'Visite ponctuelle (15 $ de base)'
      : planType === 'seasonal'
        ? 'Whole-Season Plan (15% off, 1–2 day turnaround)'
        : 'One-Time Shoveling ($15 base)';

  const labels =
    lang === 'fr'
      ? {
          intro: 'Nouvelle demande Snow Be Gone :',
          nameLabel: 'Nom',
          contactLabel: 'Contact',
          addressLabel: 'Adresse',
          planLabel: 'Forfait',
          referralLabel: 'Code de parrainage utilisé',
          detailsLabel: 'Détails',
          subjectPrefix: 'Demande de déneigement',
        }
      : {
          intro: 'New Snow Be Gone request:',
          nameLabel: 'Name',
          contactLabel: 'Contact',
          addressLabel: 'Address',
          planLabel: 'Plan',
          referralLabel: 'Referral Code Used',
          detailsLabel: 'Details',
          subjectPrefix: 'Snow Shoveling Request',
        };

  const shareableReferralCode = generateShareableReferralCode(
    values.name,
    values.address,
  );
  const textBody = `${buildBookingMessage(values, planDisplay, labels)}\n${
    lang === 'fr' ? 'Code généré pour ce client' : 'Generated client code'
  }: ${shareableReferralCode}`;

  const subject = `${labels.subjectPrefix} - ${values.address}`;

  const htmlRows: [string, string][] = [
    [labels.nameLabel, values.name],
    [labels.contactLabel, values.contact],
    [labels.addressLabel, values.address],
    [labels.planLabel, planDisplay],
  ];
  if (values.referralCode) {
    htmlRows.push([labels.referralLabel, `${values.referralCode} (5% Off)`]);
  }
  if (values.notes) {
    htmlRows.push([labels.detailsLabel, values.notes]);
  }
  htmlRows.push([
    lang === 'fr' ? 'Code client à partager' : 'Shareable Client Code',
    shareableReferralCode,
  ]);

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
      shareableReferralCode,
      subject,
      textBody,
      htmlBody,
    },
  };
}
