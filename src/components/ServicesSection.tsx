import { Car, Footprints, Home } from 'lucide-react';
import type { TranslationDictionary } from '../data/translations';

interface ServicesSectionProps {
  t: TranslationDictionary;
}

const SERVICE_ICONS = [Car, Home, Footprints] as const;

export function ServicesSection({ t }: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-2xl font-extrabold tracking-tight text-[#0c2747] sm:text-3xl">
            {t.servicesTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475d77]">
            {t.servicesSubtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.services.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx] ?? Car;
            return (
              <article
                key={service.index}
                className="rounded-xl border border-[#d5e3f2] bg-white p-7 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e0f2fe] text-[#0c2747]">
                    <Icon className="h-5 w-5 text-[#0284c7]" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#475d77]">
                    {service.index}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-[#0c2747]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475d77]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
