import { Check } from 'lucide-react';
import type { TranslationDictionary } from '../data/translations';
import type { PlanType } from '../utils/pricing';

interface PricingSectionProps {
  t: TranslationDictionary;
  onSelectPlan: (plan: PlanType) => void;
}

export function PricingSection({ t, onSelectPlan }: PricingSectionProps) {
  const handleSelect = (plan: PlanType) => {
    onSelectPlan(plan);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="pricing"
      className="border-y border-[#d5e3f2] bg-[#e9f2fb] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-2xl font-extrabold tracking-tight text-[#0c2747] sm:text-3xl">
            {t.pricingTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475d77]">
            {t.pricingSubtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {/* Pay Per Job Card */}
          <div className="flex flex-col rounded-xl border border-[#d5e3f2] bg-white p-8">
            <h3 className="font-display text-xl font-bold text-[#0c2747]">
              {t.plan1Title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475d77]">
              {t.plan1Desc}
            </p>

            <div className="mt-5 flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-3xl font-bold tabular-nums text-[#0c2747]">
                {t.plan1PriceValue}
              </span>
              <span className="text-sm font-medium text-[#475d77]">
                {t.plan1PriceUnit}
              </span>
            </div>

            <ul className="my-7 flex-1 space-y-3">
              {t.plan1Bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#354c66]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => handleSelect('one-time')}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#b8cee6] bg-white px-5 py-2.5 text-sm font-semibold text-[#0c2747] transition-colors duration-150 hover:border-[#0284c7] hover:text-[#0284c7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284c7]"
            >
              {t.plan1Btn}
            </button>
          </div>

          {/* Whole-Season Coverage Card */}
          <div className="flex flex-col rounded-xl border border-[#1f4f82] bg-gradient-to-b from-[#0c2747] to-[#081c33] p-8 text-white">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-xl font-bold text-white">
                {t.plan2Title}
              </h3>
              <span className="shrink-0 whitespace-nowrap text-xs font-semibold tracking-wide text-emerald-300">
                {t.plan2Kicker}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {t.plan2Desc}
            </p>

            <div className="mt-5 flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-3xl font-bold tabular-nums text-sky-300">
                {t.plan2PriceValue}
              </span>
              <span className="text-sm font-medium text-slate-300">
                {t.plan2PriceUnit}
              </span>
            </div>

            <ul className="my-7 flex-1 space-y-3">
              {t.plan2Bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-300"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => handleSelect('seasonal')}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              {t.plan2Btn}
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs font-medium leading-relaxed text-[#354c66] sm:text-sm">
          {t.pricingAddonsNote}
        </p>
      </div>
    </section>
  );
}
