import type { TranslationDictionary } from '../data/translations';

interface HeaderProps {
  t: TranslationDictionary;
}

export function Header({ t }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-sky-200/15 bg-[#081c33]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        <a
          href="#"
          className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap font-display text-lg font-extrabold tracking-normal text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
        >
          <img
            src={`${import.meta.env.BASE_URL}logo-mark.png`}
            alt="Snow Be Gone logo"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-0.5 shadow-sm ring-1 ring-white/25"
          />
          <span>
            <span className="text-sky-400">Snow</span>{' '}
            <span>Be Gone</span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex"
        >
          <a
            href="#services"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            {t.navServices}
          </a>
          <a
            href="#pricing"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            {t.navPricing}
          </a>
          <a
            href="#estimator"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            {t.navEstimate}
          </a>
          <a
            href="#contact"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            {t.navContact}
          </a>
        </nav>

        <div className="flex shrink-0 items-center">
          <a
            href="#contact"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            {t.navBook}
          </a>
        </div>
      </div>
    </header>
  );
}
