import { useState } from 'react';
import { Globe, Phone, Snowflake } from 'lucide-react';
import heroWinterImg from '../assets/images/hero_winter_driveway_1797353673466.jpg';
import { BUSINESS_INFO, type TranslationDictionary } from '../data/translations';
import type { Language } from '../utils/pricing';

interface HeroProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationDictionary;
}

const HERO_IMAGE_PATH = heroWinterImg;

export function Hero({ lang, onChangeLang, t }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="relative overflow-hidden border-b-4 border-sky-600 bg-gradient-to-b from-[#081c33] via-[#0c2747] to-[#11335a] text-white">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-8">
        {/* Language Page Switcher Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-sky-200/15 pb-4">
          <p className="text-sm font-medium tracking-wide text-sky-300">
            {t.heroKicker}
          </p>

          <div
            role="group"
            aria-label={t.languageSwitchLabel}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-200/20 bg-white/5 p-1"
          >
            <Globe className="ml-2 mr-1 h-4 w-4 text-sky-300" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                lang === 'en'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                lang === 'fr'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              Français
            </button>
          </div>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="max-w-xl text-balance font-display text-[clamp(2.25rem,4vw,3.4rem)] font-extrabold leading-[1.12] tracking-tight text-white">
              {t.heroTitle}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {t.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                {t.heroCtaPrimary}
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneUri}`}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-sky-200/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-sky-300 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                <Phone className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>{t.heroCtaCall}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-64 overflow-hidden rounded-xl border border-sky-200/20 bg-[#0d2d52] sm:h-80 lg:h-full lg:min-h-[340px]">
              {!imageError ? (
                <>
                  <img
                    src={HERO_IMAGE_PATH}
                    alt={t.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081c33]/45 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0f345e] to-[#081c33] p-6 text-center">
                  <Snowflake className="h-10 w-10 text-sky-300" aria-hidden="true" />
                  <p className="max-w-xs text-sm font-medium text-sky-100">
                    {t.heroImageAlt}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Key Stats Row */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-sky-200/15 rounded-xl border border-sky-200/20 bg-white/5 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-baseline justify-between gap-3 px-6 py-4 sm:block">
            <div className="font-mono text-2xl font-bold tabular-nums text-sky-300">
              {t.stat1Value}
            </div>
            <div className="mt-1 text-sm text-slate-200">{t.stat1Label}</div>
          </div>
          <div className="flex items-baseline justify-between gap-3 px-6 py-4 sm:block">
            <div className="font-mono text-2xl font-bold tabular-nums text-sky-300">
              {t.stat2Value}
            </div>
            <div className="mt-1 text-sm text-slate-200">{t.stat2Label}</div>
          </div>
          <div className="flex items-baseline justify-between gap-3 px-6 py-4 sm:block">
            <div className="font-mono text-2xl font-bold tabular-nums text-sky-300">
              {t.stat3Value}
            </div>
            <div className="mt-1 text-sm text-slate-200">{t.stat3Label}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
