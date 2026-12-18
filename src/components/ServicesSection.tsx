import { Car, Footprints, GraduationCap, Home, ShieldCheck } from 'lucide-react';
import type { TranslationDictionary } from '../data/translations';

interface ServicesSectionProps {
  t: TranslationDictionary;
}

const SERVICE_ICONS = [Car, Footprints, Home] as const;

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

        {/* Salt Included & Car Snow Clearing Callout Row */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div
            data-testid="salt-included-card"
            className="flex items-start gap-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0c2747]">
                {t.saltBadgeTitle}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#354c66]">
                {t.saltBadgeDesc}
              </p>
            </div>
          </div>

          <div
            data-testid="car-clearing-card"
            className="flex items-start gap-4 rounded-xl border border-[#cfe2f5] bg-[#eef6fd] p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0284c7] text-white">
              <Car className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0c2747]">
                {t.carAddonBannerTitle}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#354c66]">
                {t.carAddonBannerDesc}
              </p>
            </div>
          </div>
        </div>

        <div
          data-testid="student-run-story"
          className="mt-6 flex flex-col gap-4 rounded-xl border border-[#cfe2f5] bg-gradient-to-r from-[#eef6fd] via-white to-[#eef6fd] p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0c2747] text-sky-300">
            <GraduationCap className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
              {t.studentKicker}
            </div>
            <h3 className="mt-1 font-display text-lg font-bold text-[#0c2747]">
              {t.studentTitle}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#354c66] sm:text-base">
              {t.studentBody}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
