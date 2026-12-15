import { useState, type FormEvent } from 'react';
import { Check, Copy, Gift, Mail, MessageSquare, Phone, Tag } from 'lucide-react';
import { BUSINESS_INFO, type TranslationDictionary } from '../data/translations';
import {
  buildBookingMessage,
  buildEmailHref,
  buildSmsHref,
  generateShareableReferralCode,
  isReferralCodeValid,
  normalizeReferralCode,
  validateBookingForm,
  type BookingValidationErrors,
  type PlanType,
} from '../utils/pricing';

interface ContactSectionProps {
  t: TranslationDictionary;
  planType: PlanType;
  onChangePlanType: (plan: PlanType) => void;
  referralCode: string;
  onChangeReferralCode: (code: string) => void;
  notes: string;
  onChangeNotes: (notes: string) => void;
}

export function ContactSection({
  t,
  planType,
  onChangePlanType,
  referralCode,
  onChangeReferralCode,
  notes,
  onChangeNotes,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [preparedAddress, setPreparedAddress] = useState('');
  const [generatedReferralCode, setGeneratedReferralCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  const referralValid = isReferralCodeValid(referralCode);
  const normalizedReferral = normalizeReferralCode(referralCode);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateBookingForm({
      name,
      contact,
      address,
      planType,
      referralCode,
      notes,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setPreparedMessage(null);
      setGeneratedReferralCode(null);
      return;
    }

    const planDisplayText =
      planType === 'seasonal' ? t.formPlanSeasonal : t.formPlanOneTime;

    const message = buildBookingMessage(
      { name, contact, address, planType, referralCode, notes },
      planDisplayText,
      {
        intro: t.msgIntro,
        nameLabel: t.msgName,
        contactLabel: t.msgContact,
        addressLabel: t.msgAddress,
        planLabel: t.msgPlan,
        referralLabel: t.msgReferral,
        detailsLabel: t.msgDetails,
        subjectPrefix: t.msgSubjectPrefix,
      },
    );

    setPreparedMessage(message);
    setPreparedAddress(address);
    setGeneratedReferralCode(generateShareableReferralCode(name, address));
    setCopied(false);
    setCodeCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyShareCode = async () => {
    if (!generatedReferralCode) return;
    try {
      await navigator.clipboard.writeText(generatedReferralCode);
      setCodeCopied(true);
    } catch {
      setCodeCopied(false);
    }
  };

  const smsHref = preparedMessage
    ? buildSmsHref(BUSINESS_INFO.phoneUri, preparedMessage)
    : '#';
  const emailHref = preparedMessage
    ? buildEmailHref(
        BUSINESS_INFO.email,
        t.msgSubjectPrefix,
        preparedAddress,
        preparedMessage,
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
          <div className="flex flex-wrap items-center justify-center gap-3 border-b border-[#e2ecf7] pb-6">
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
                  htmlFor="booking-contact"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.formPhoneLabel}
                </label>
                <input
                  id="booking-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (errors.contact) {
                      setErrors((prev) => ({ ...prev, contact: undefined }));
                    }
                  }}
                  placeholder={t.formPhonePh}
                  aria-invalid={Boolean(errors.contact)}
                  className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
                {errors.contact && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.contact === 'required'
                      ? t.errorContactRequired
                      : t.errorContactInvalid}
                  </p>
                )}
              </div>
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
                    className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] py-2.5 pl-9 pr-3.5 font-mono text-sm uppercase text-[#0c2340] placeholder:normal-case placeholder:font-sans focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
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

            <div>
              <label
                htmlFor="booking-notes"
                className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
              >
                {t.formNotesLabel}
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => onChangeNotes(e.target.value)}
                placeholder={t.formNotesPh}
                className="w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#0284c7] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0369a1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284c7]"
            >
              {t.formSubmit}
            </button>

            {preparedMessage && (
              <div
                data-testid="booking-prepared"
                className="space-y-4 rounded-lg border border-emerald-300 bg-emerald-50 p-5 text-center text-emerald-950"
              >
                <div className="flex items-center justify-center gap-2 text-sm font-semibold">
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>{t.msgReady}</span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={smsHref}
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0284c7] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0369a1]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>{t.msgSmsBtn}</span>
                  </a>

                  <a
                    href={emailHref}
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#b8cee6] bg-white px-4 py-2 text-sm font-semibold text-[#0c2747] transition-colors duration-150 hover:border-[#0284c7] hover:text-[#0284c7]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{t.msgEmailBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#b8cee6] bg-white px-4 py-2 text-sm font-semibold text-[#0c2747] transition-colors duration-150 hover:border-[#0284c7] hover:text-[#0284c7]"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copied ? t.msgCopiedBtn : t.msgCopyBtn}</span>
                  </button>
                </div>

                {generatedReferralCode && (
                  <div
                    data-testid="generated-referral-box"
                    className="border-t border-emerald-200 pt-4 text-left sm:flex sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                        {t.yourReferralTitle}
                      </div>
                      <p className="mt-0.5 text-xs text-emerald-900">
                        {t.yourReferralDesc}
                      </p>
                    </div>
                    <div className="mt-3 flex shrink-0 items-center gap-2 sm:mt-0">
                      <span
                        data-testid="generated-referral-code"
                        className="rounded-md border border-emerald-300 bg-white px-3 py-1.5 font-mono text-sm font-bold tracking-wider text-emerald-950"
                      >
                        {generatedReferralCode}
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
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
