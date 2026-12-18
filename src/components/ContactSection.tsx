import { useState, type FormEvent } from 'react';
import {
  Car,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Gift,
  Mail,
  MessageSquare,
  Phone,
  Tag,
} from 'lucide-react';
import { BUSINESS_INFO, type TranslationDictionary } from '../data/translations';
import {
  buildBookingMessage,
  buildEmailHref,
  formatTimeSlot,
  generateShareableReferralCode,
  hasEarlyMorningSelection,
  isReferralCodeValid,
  normalizeReferralCode,
  sortTimeSlots,
  validateBookingForm,
  type BookingValidationErrors,
  type Language,
  type PlanType,
} from '../utils/pricing';
import { DateCalendarPicker } from './DateCalendarPicker';
import { TimeSlotPicker } from './TimeSlotPicker';

interface ContactSectionProps {
  lang: Language;
  t: TranslationDictionary;
  planType: PlanType;
  onChangePlanType: (plan: PlanType) => void;
  includeCar: boolean;
  onChangeIncludeCar: (includeCar: boolean) => void;
  referralCode: string;
  onChangeReferralCode: (code: string) => void;
  notes: string;
  onChangeNotes: (notes: string) => void;
}

interface SubmissionState {
  deliveredDirectly: boolean;
  shareableCode: string;
  fallbackMessage: string;
  fallbackAddress: string;
}

const SHARED_BACKEND_REQUESTS_URL =
  'https://ais-pre-cw4zqgaxmqqthu7clgxnjd-595409422241.us-west1.run.app/api/requests';

export function ContactSection({
  lang,
  t,
  planType,
  onChangePlanType,
  includeCar,
  onChangeIncludeCar,
  referralCode,
  onChangeReferralCode,
  notes,
  onChangeNotes,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [chooseHour, setChooseHour] = useState(false);
  const [preferredTimeSlots, setPreferredTimeSlots] = useState<string[]>([]);
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState | null>(null);
  const [copied, setCopied] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  const referralValid = isReferralCodeValid(referralCode);
  const normalizedReferral = normalizeReferralCode(referralCode);

  const handleToggleTimeSlot = (slot: string) => {
    setPreferredTimeSlots((prev) => {
      const nextSet = new Set(prev);
      if (nextSet.has(slot)) {
        nextSet.delete(slot);
      } else {
        nextSet.add(slot);
      }
      return sortTimeSlots(Array.from(nextSet));
    });
    if (errors.preferredTimeSlots) {
      setErrors((prev) => ({ ...prev, preferredTimeSlots: undefined }));
    }
  };

  const handleClearTimeSlots = () => {
    setPreferredTimeSlots([]);
    if (errors.preferredTimeSlots) {
      setErrors((prev) => ({ ...prev, preferredTimeSlots: undefined }));
    }
  };

  const handleToggleChooseHour = (checked: boolean) => {
    setChooseHour(checked);
    if (!checked) {
      setPreferredTimeSlots([]);
      if (errors.preferredTimeSlots) {
        setErrors((prev) => ({ ...prev, preferredTimeSlots: undefined }));
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const activeSlots = chooseHour ? preferredTimeSlots : [];

    const nextErrors = validateBookingForm({
      name,
      phone,
      email,
      address,
      planType,
      preferredDate,
      preferredTimeSlots: activeSlots,
      includeCarClearing: includeCar,
      referralCode,
      notes,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmission(null);
      return;
    }

    const planDisplayText =
      planType === 'seasonal' ? t.formPlanSeasonal : t.formPlanOneTime;
    const formattedSlots = activeSlots.map((slot) => formatTimeSlot(slot, lang));
    const earlySelected = hasEarlyMorningSelection(activeSlots);

    const fallbackMessage = buildBookingMessage(
      {
        name,
        phone,
        email,
        address,
        planType,
        preferredDate,
        preferredTimeSlots: activeSlots,
        includeCarClearing: includeCar,
        referralCode,
        notes,
      },
      planDisplayText,
      {
        intro: t.msgIntro,
        nameLabel: t.msgName,
        phoneLabel: t.msgPhone,
        emailLabel: t.msgEmail,
        addressLabel: t.msgAddress,
        planLabel: t.msgPlan,
        dateLabel: t.msgDate,
        timeSlotsLabel: t.msgTimeSlots,
        earlyNoteLabel: t.msgEarlyNoteLabel,
        earlyNoteValue: t.msgEarlyNoteValue,
        carLabel: t.msgCarLabel,
        carYes: t.msgCarYes,
        carNo: t.msgCarNo,
        referralLabel: t.msgReferral,
        detailsLabel: t.msgDetails,
        subjectPrefix: t.msgSubjectPrefix,
      },
      formattedSlots,
    );

    const shareableCodeFallback = generateShareableReferralCode(name, address);
    const requestPayload = JSON.stringify({
      name,
      phone,
      email,
      address,
      planType,
      preferredDate,
      preferredTimeSlots: activeSlots,
      includeCarClearing: includeCar,
      referralCode,
      notes,
      lang,
    });

    const postRequest = async (endpoint: string) => {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestPayload,
      });
      const json = await res.json().catch(() => null);
      return { res, json };
    };

    const sendViaFormSubmit = async (): Promise<boolean> => {
      try {
        const res = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(BUSINESS_INFO.email)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: name.trim(),
              phone: phone.trim(),
              email: email.trim() || 'Not provided',
              address: address.trim(),
              preferred_date: preferredDate,
              shoveling_done_at:
                formattedSlots.length > 0
                  ? formattedSlots.join(', ')
                  : 'Flexible (no hour selected)',
              early_morning_cash_surcharge: earlySelected
                ? t.msgEarlyNoteValue
                : 'No',
              unsnow_car: includeCar ? t.msgCarYes : t.msgCarNo,
              service_plan: planDisplayText,
              referred_by: normalizedReferral || 'None',
              details: notes.trim() || 'None',
              _subject: `${t.msgSubjectPrefix} - ${address.trim()} (${preferredDate})`,
              _template: 'table',
              _captcha: 'false',
            }),
          },
        );
        const result = await res.json().catch(() => null);
        return Boolean(
          res.ok && (result?.success === true || result?.success === 'true'),
        );
      } catch {
        return false;
      }
    };

    setIsSubmitting(true);
    try {
      let { res: response, json: data } = await postRequest('/api/requests');

      if (!data && response.status === 404 && typeof window !== 'undefined') {
        const isGithubPages = window.location.hostname.endsWith('github.io');
        if (isGithubPages) {
          try {
            const fallbackResult = await postRequest(SHARED_BACKEND_REQUESTS_URL);
            response = fallbackResult.res;
            data = fallbackResult.json;
          } catch {
            // Fall through to direct FormSubmit relay
          }
        }
      }

      if (!data) {
        const relayedDirectly = await sendViaFormSubmit();
        setSubmission({
          deliveredDirectly: relayedDirectly,
          shareableCode: shareableCodeFallback,
          fallbackMessage,
          fallbackAddress: address,
        });
        setCopied(false);
        setCodeCopied(false);
        return;
      }

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setSubmitError(t.errorSubmitFailed);
        }
        setSubmission(null);
        return;
      }

      let deliveredDirectly = Boolean(data.emailSent);
      if (!deliveredDirectly) {
        deliveredDirectly = await sendViaFormSubmit();
      }

      const shareableCode =
        typeof data.shareableReferralCode === 'string'
          ? data.shareableReferralCode
          : shareableCodeFallback;

      setSubmission({
        deliveredDirectly,
        shareableCode,
        fallbackMessage,
        fallbackAddress: address,
      });
      setCopied(false);
      setCodeCopied(false);
    } catch {
      setSubmitError(t.errorSubmitFailed);
      setSubmission(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(submission.fallbackMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyShareCode = async () => {
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(submission.shareableCode);
      setCodeCopied(true);
    } catch {
      setCodeCopied(false);
    }
  };

  const emailHref = submission
    ? buildEmailHref(
        BUSINESS_INFO.email,
        t.msgSubjectPrefix,
        submission.fallbackAddress,
        submission.fallbackMessage,
      )
    : '#';

  return (
    <section
      id="contact"
      className="border-t border-[#d5e3f2] bg-[#e9f2fb] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-2xl font-extrabold tracking-tight text-[#0c2747] sm:text-3xl">
            {t.contactTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475d77]">
            {t.contactSubtitle}
          </p>
        </div>

        {/* Referral Program Callout Card */}
        <div
          data-testid="referral-program-banner"
          className="mt-10 flex items-start gap-4 rounded-xl border border-amber-400/35 bg-[#0c223d] px-5 py-4 text-white sm:items-center sm:px-6 sm:py-5"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-400/10 text-amber-300">
            <Gift className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-amber-300">
              {t.referralBannerTitle}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">
              {t.referralBannerDesc}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#d5e3f2] bg-white p-6 sm:p-8">
          <div className="border-b border-[#e2ecf7] pb-6 text-center">
            <p className="mb-3.5 text-sm leading-relaxed text-[#475d77]">
              {t.contactDirectNote}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneUri}`}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#bae6fd] bg-[#eef6fd] px-4 py-2 text-sm font-semibold text-[#0c2747] transition-colors duration-150 hover:border-[#0284c7] hover:bg-[#e0f2fe]"
              >
                <Phone className="h-4 w-4 text-[#0284c7]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneIntl}</span>
              </a>

              <a
                href={`sms:${BUSINESS_INFO.phoneUri}`}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#bae6fd] bg-[#eef6fd] px-4 py-2 text-sm font-semibold text-[#0c2747] transition-colors duration-150 hover:border-[#0284c7] hover:bg-[#e0f2fe]"
              >
                <MessageSquare className="h-4 w-4 text-[#0284c7]" aria-hidden="true" />
                <span>{t.directText}</span>
              </a>

              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#bae6fd] bg-[#eef6fd] px-4 py-2 text-sm font-semibold text-[#0c2747] transition-colors duration-150 hover:border-[#0284c7] hover:bg-[#e0f2fe]"
              >
                <Mail className="h-4 w-4 text-[#0284c7]" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
          </div>

          <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.formNameLabel}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder={t.formNamePh}
                  aria-invalid={Boolean(errors.name)}
                  className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {t.errorNameRequired}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.formPhoneLabel}
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  placeholder={t.formPhonePh}
                  aria-invalid={Boolean(errors.phone)}
                  className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.phone === 'required'
                      ? t.errorPhoneRequired
                      : t.errorPhoneInvalid}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-email"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.formEmailLabel}
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder={t.formEmailPh}
                  aria-invalid={Boolean(errors.email)}
                  className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
                {errors.email ? (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {t.errorEmailInvalid}
                  </p>
                ) : (
                  <p className="mt-1.5 text-xs text-[#475d77]">{t.formEmailHint}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-address"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.formAddressLabel}
                </label>
                <input
                  id="booking-address"
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (errors.address) {
                      setErrors((prev) => ({ ...prev, address: undefined }));
                    }
                  }}
                  placeholder={t.formAddressPh}
                  aria-invalid={Boolean(errors.address)}
                  className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
                {errors.address && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {t.errorAddressRequired}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-plan"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.formPlanLabel}
                </label>
                <select
                  id="booking-plan"
                  value={planType}
                  onChange={(e) => onChangePlanType(e.target.value as PlanType)}
                  className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                >
                  <option value="seasonal">{t.formPlanSeasonal}</option>
                  <option value="one-time">{t.formPlanOneTime}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-referral"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.formReferralLabel}
                </label>
                <div className="relative">
                  <Tag
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475d77]"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-referral"
                    type="text"
                    value={referralCode}
                    onChange={(e) => {
                      onChangeReferralCode(e.target.value);
                      if (errors.referralCode) {
                        setErrors((prev) => ({ ...prev, referralCode: undefined }));
                      }
                    }}
                    placeholder={t.formReferralPh}
                    aria-invalid={Boolean(errors.referralCode)}
                    className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] py-2.5 pl-9 pr-3.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
                {errors.referralCode ? (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {t.errorReferralInvalid}
                  </p>
                ) : referralValid ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {t.estReferralApplied} ({normalizedReferral})
                    </span>
                  </p>
                ) : (
                  <p className="mt-1.5 text-xs text-[#475d77]">{t.formReferralHint}</p>
                )}
              </div>
            </div>

            {/* Car Clearing Add-On + Salt Included Note */}
            <label
              htmlFor="booking-car"
              className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#c8daee] bg-[#f8fbff] p-3.5 transition-colors hover:border-[#0284c7]/60"
            >
              <input
                id="booking-car"
                type="checkbox"
                checked={includeCar}
                onChange={(e) => onChangeIncludeCar(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#0284c7]"
              />
              <div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0c2747]">
                  <Car className="h-4 w-4 text-[#0284c7]" aria-hidden="true" />
                  <span>{t.formCarLabel}</span>
                </div>
                <p className="mt-0.5 text-xs text-[#475d77]">{t.formCarSub}</p>
              </div>
            </label>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-sm font-semibold text-[#0c2747]"
              >
                {t.formNotesLabel}
              </label>
              <p className="mb-1.5 mt-0.5 text-xs text-[#475d77]">{t.formNotesHint}</p>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => onChangeNotes(e.target.value)}
                placeholder={t.formNotesPh}
                className="w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {/* Preferred Date Calendar */}
            <div>
              <div className="mb-2 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                <span className="text-sm font-semibold text-[#0c2747]">
                  {t.formDateLabel}
                </span>
                <span className="text-xs leading-snug text-[#475d77]">
                  {t.formDateHint}
                </span>
              </div>
              <DateCalendarPicker
                lang={lang}
                t={t}
                value={preferredDate}
                hasError={Boolean(errors.preferredDate)}
                onChange={(nextDate) => {
                  setPreferredDate(nextDate);
                  if (errors.preferredDate) {
                    setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                  }
                }}
              />
              {errors.preferredDate && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.preferredDate === 'required'
                    ? t.errorDateRequired
                    : t.errorDateInvalid}
                </p>
              )}
            </div>

            {/* Optional Hour Checkbox UNDER the Date + Collapsible Time Slot Dropdown */}
            <div className="space-y-3">
              <label
                htmlFor="booking-choose-hour"
                className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#c8daee] bg-[#f8fbff] px-4 py-3.5 transition-colors hover:border-[#0284c7]/60"
              >
                <div className="flex items-start gap-3">
                  <input
                    id="booking-choose-hour"
                    type="checkbox"
                    checked={chooseHour}
                    onChange={(e) => handleToggleChooseHour(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#0284c7]"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0c2747]">
                      <Clock className="h-4 w-4 text-[#0284c7]" aria-hidden="true" />
                      <span>{t.formChooseHourLabel}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#475d77]">
                      {t.formChooseHourSub}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#475d77] transition-transform duration-150 ${
                    chooseHour ? 'rotate-180 text-[#0284c7]' : ''
                  }`}
                  aria-hidden="true"
                />
              </label>

              {chooseHour && (
                <div data-testid="hour-dropdown-panel">
                  <TimeSlotPicker
                    lang={lang}
                    t={t}
                    selectedSlots={preferredTimeSlots}
                    hasError={Boolean(errors.preferredTimeSlots)}
                    onToggleSlot={handleToggleTimeSlot}
                    onClear={handleClearTimeSlots}
                  />
                  {errors.preferredTimeSlots && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {t.errorTimeInvalid}
                    </p>
                  )}
                </div>
              )}
            </div>

            {submitError && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              >
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#0284c7] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0369a1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284c7] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? t.formSubmitting : t.formSubmit}
            </button>

            {submission && (
              <div
                data-testid="booking-prepared"
                className={`space-y-4 rounded-lg border p-5 text-center ${
                  submission.deliveredDirectly
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                    : 'border-amber-300 bg-amber-50 text-amber-950'
                }`}
              >
                <div className="flex items-center justify-center gap-2 text-sm font-semibold">
                  <Check
                    className={`h-4 w-4 shrink-0 ${
                      submission.deliveredDirectly ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {submission.deliveredDirectly
                      ? t.msgSentDirect
                      : t.msgSavedWithFallback}
                  </span>
                </div>

                {!submission.deliveredDirectly && (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0284c7] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0369a1]"
                    >
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{copied ? t.msgCopiedBtn : t.msgCopyBtn}</span>
                    </button>

                    <a
                      href={emailHref}
                      className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#b8cee6] bg-white px-4 py-2 text-sm font-semibold text-[#0c2747] transition-colors duration-150 hover:border-[#0284c7] hover:text-[#0284c7]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{t.msgEmailBtn}</span>
                    </a>
                  </div>
                )}

                <div
                  data-testid="generated-referral-box"
                  className={`border-t pt-4 text-left sm:flex sm:items-center sm:justify-between sm:gap-4 ${
                    submission.deliveredDirectly
                      ? 'border-emerald-200'
                      : 'border-amber-200'
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-bold uppercase tracking-wide ${
                        submission.deliveredDirectly
                          ? 'text-emerald-800'
                          : 'text-amber-900'
                      }`}
                    >
                      {t.yourReferralTitle}
                    </div>
                    <p
                      className={`mt-0.5 text-xs ${
                        submission.deliveredDirectly
                          ? 'text-emerald-900'
                          : 'text-amber-950'
                      }`}
                    >
                      {t.yourReferralDesc}
                    </p>
                  </div>
                  <div className="mt-3 flex shrink-0 items-center gap-2 sm:mt-0">
                    <span
                      data-testid="generated-referral-code"
                      className={`rounded-md border bg-white px-3 py-1.5 font-mono text-sm font-bold tracking-wider ${
                        submission.deliveredDirectly
                          ? 'border-emerald-300 text-emerald-950'
                          : 'border-amber-300 text-amber-950'
                      }`}
                    >
                      {submission.shareableCode}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyShareCode}
                      className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 transition-colors duration-150 hover:bg-emerald-100"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{codeCopied ? t.copiedCodeBtn : t.copyCodeBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
