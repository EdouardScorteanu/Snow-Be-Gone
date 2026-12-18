import { Car, Check, Tag } from 'lucide-react';
import type { TranslationDictionary } from '../data/translations';
import {
  calculateEstimate,
  formatPriceRange,
  type Language,
  type PlanType,
  type PropertySize,
  type SnowfallLevel,
} from '../utils/pricing';

interface EstimatorSectionProps {
  lang: Language;
  t: TranslationDictionary;
  size: PropertySize;
  onChangeSize: (size: PropertySize) => void;
  includePatio: boolean;
  onChangeIncludePatio: (includePatio: boolean) => void;
  includeCar: boolean;
  onChangeIncludeCar: (includeCar: boolean) => void;
  snowfall: SnowfallLevel;
  onChangeSnowfall: (snowfall: SnowfallLevel) => void;
  isSeasonal: boolean;
  onChangeIsSeasonal: (isSeasonal: boolean) => void;
  referralCode: string;
  onChangeReferralCode: (code: string) => void;
  onRequestQuote: (planType: PlanType, summaryNotes: string) => void;
}

export function EstimatorSection({
  lang,
  t,
  size,
  onChangeSize,
  includePatio,
  onChangeIncludePatio,
  includeCar,
  onChangeIncludeCar,
  snowfall,
  onChangeSnowfall,
  isSeasonal,
  onChangeIsSeasonal,
  referralCode,
  onChangeReferralCode,
  onRequestQuote,
}: EstimatorSectionProps) {
  const estimate = calculateEstimate({
    size,
    includePatio,
    includeCar,
    snowfall,
    isSeasonal,
    referralCode,
  });

  const formattedRange = formatPriceRange(estimate.low, estimate.high, lang);

  const handleRequestQuote = () => {
    const sizeLabelMap: Record<PropertySize, string> = {
      small: t.estSizeSmall,
      medium: t.estSizeMed,
      large: t.estSizeLarge,
    };
    const patioLabel = includePatio ? t.estPatioYes : t.estPatioNo;
    const snowLabelMap: Record<SnowfallLevel, string> = {
      light: t.estSnowLight,
      moderate: t.estSnowMod,
      heavy: t.estSnowHeavy,
    };

    const parts = [
      `${t.notePrefix}: ${sizeLabelMap[size]}`,
      `${t.notePatio}: ${patioLabel}`,
      `${t.noteSnow}: ${snowLabelMap[snowfall]}`,
    ];
    if (includeCar) {
      parts.push(`${t.noteCar}: ${t.msgCarYes}`);
    }
    if (estimate.hasReferralDiscount) {
      parts.push(`${t.noteReferral}: ${estimate.normalizedReferralCode}`);
    }
    parts.push(`${t.noteEst}: ${formattedRange}`);

    onRequestQuote(isSeasonal ? 'seasonal' : 'one-time', parts.join(' | '));

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="estimator" className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-2xl font-extrabold tracking-tight text-[#0c2747] sm:text-3xl">
            {t.estTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475d77]">
            {t.estSubtitle}
          </p>
        </div>

        <div className="mt-10 rounded-xl border border-[#d5e3f2] bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="est-size"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.estSizeLabel}
                </label>
                <select
                  id="est-size"
                  value={size}
                  onChange={(e) => onChangeSize(e.target.value as PropertySize)}
                  className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                >
                  <option value="small">{t.estSizeSmall}</option>
                  <option value="medium">{t.estSizeMed}</option>
                  <option value="large">{t.estSizeLarge}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="est-patio"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.estPatioLabel}
                </label>
                <select
                  id="est-patio"
                  value={includePatio ? 'yes' : 'no'}
                  onChange={(e) => onChangeIncludePatio(e.target.value === 'yes')}
                  className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                >
                  <option value="no">{t.estPatioNo}</option>
                  <option value="yes">{t.estPatioYes}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="est-snow"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.estSnowLabel}
                </label>
                <select
                  id="est-snow"
                  value={snowfall}
                  onChange={(e) => onChangeSnowfall(e.target.value as SnowfallLevel)}
                  className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] px-3.5 py-2.5 text-sm text-[#0c2340] focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                >
                  <option value="light">{t.estSnowLight}</option>
                  <option value="moderate">{t.estSnowMod}</option>
                  <option value="heavy">{t.estSnowHeavy}</option>
                </select>
              </div>

              <label
                htmlFor="est-car-toggle"
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#c8daee] bg-[#f8fbff] p-3.5 transition-colors hover:border-[#0284c7]/60"
              >
                <input
                  id="est-car-toggle"
                  type="checkbox"
                  checked={includeCar}
                  onChange={(e) => onChangeIncludeCar(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#0284c7]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#0c2747]">
                    <Car className="h-4 w-4 text-[#0284c7]" aria-hidden="true" />
                    <span>{t.estCarToggleTitle}</span>
                  </div>
                  <div className="text-xs text-[#475d77]">{t.estCarToggleSub}</div>
                </div>
              </label>

              <label
                htmlFor="est-seasonal-toggle"
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-sky-200 bg-[#e8f2fc] p-3.5"
              >
                <input
                  id="est-seasonal-toggle"
                  type="checkbox"
                  checked={isSeasonal}
                  onChange={(e) => onChangeIsSeasonal(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#0284c7]"
                />
                <div>
                  <div className="text-sm font-semibold text-[#0c2747]">
                    {t.estToggleTitle}
                  </div>
                  <div className="text-xs text-[#475d77]">{t.estToggleSub}</div>
                </div>
              </label>

              <div>
                <label
                  htmlFor="est-referral"
                  className="mb-1.5 block text-sm font-semibold text-[#0c2747]"
                >
                  {t.estReferralLabel}
                </label>
                <div className="relative">
                  <Tag
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475d77]"
                    aria-hidden="true"
                  />
                  <input
                    id="est-referral"
                    type="text"
                    value={referralCode}
                    onChange={(e) => onChangeReferralCode(e.target.value)}
                    placeholder={t.estReferralPh}
                    className="min-h-[44px] w-full rounded-lg border border-[#c8daee] bg-[#f8fbff] py-2.5 pl-9 pr-3.5 font-mono text-sm uppercase text-[#0c2340] placeholder:normal-case placeholder:font-sans focus:border-[#0284c7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
                {estimate.hasReferralDiscount && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {t.estReferralApplied} ({estimate.normalizedReferralCode})
                    </span>
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#194370] bg-gradient-to-b from-[#0c2747] to-[#081c33] p-7 text-center text-white">
              <div>
                <div className="text-xs font-semibold tracking-wide text-sky-300">
                  {t.estResultLabel}
                </div>

                <div
                  data-testid="estimate-price-output"
                  className="mt-3 font-mono text-4xl font-bold tracking-tight tabular-nums text-white"
                >
                  {formattedRange}
                </div>

                <div className="mt-2 text-xs font-semibold text-amber-300">
                  {t.estEstimationBadge}
                </div>

                <div className="mt-3 flex flex-col items-center gap-1.5 text-xs font-semibold">
                  {isSeasonal ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-300">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.estSavingsNote}</span>
                    </span>
                  ) : (
                    !estimate.hasReferralDiscount && (
                      <span className="text-slate-300">{t.estStandardNote}</span>
                    )
                  )}

                  {estimate.hasReferralDiscount && (
                    <span className="inline-flex items-center gap-1.5 text-emerald-300">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {t.estReferralNote} ({estimate.normalizedReferralCode})
                      </span>
                    </span>
                  )}

                  {includeCar && (
                    <span className="inline-flex items-center gap-1.5 text-sky-200">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.estCarNote}</span>
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.estSaltNote}</span>
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-300">
                  {t.estDisclaimer}
                </p>
              </div>

              <button
                type="button"
                onClick={handleRequestQuote}
                className="mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                {t.estCta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
