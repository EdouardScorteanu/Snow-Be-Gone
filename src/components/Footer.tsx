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
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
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
