import { BUSINESS_INFO, type TranslationDictionary } from '../data/translations';
import type { Language } from '../utils/pricing';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationDictionary;
}

export function Footer({ lang, onChangeLang, t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#133863] bg-[#081c33] py-9 text-sm text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="#"
            aria-label="Snow Be Gone"
            className="inline-flex shrink-0 items-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/image_455c694d.png`}
              alt="Snow Be Gone"
              width={72}
              height={54}
              className="h-12 w-auto object-contain"
            />
          </a>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:justify-start">
            <span>
              © {year} {t.footerRights}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={`tel:${BUSINESS_INFO.phoneUri}`}
              className="font-mono tabular-nums text-sky-100 hover:text-sky-300 hover:underline"
            >
              {BUSINESS_INFO.phoneIntl}
            </a>
          <span aria-hidden="true">·</span>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="text-sky-100 hover:text-sky-300 hover:underline"
            >
              {BUSINESS_INFO.email}
            </a>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onChangeLang(lang === 'en' ? 'fr' : 'en')}
            className="cursor-pointer whitespace-nowrap text-xs font-semibold text-sky-300 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            {lang === 'en' ? 'Voir la page en français' : 'View page in English'}
          </button>
        </div>
      </div>
    </footer>
  );
}
