import { useMemo, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import type { TranslationDictionary } from '../data/translations';
import { getTodayIsoDate, type Language } from '../utils/pricing';

interface DateCalendarPickerProps {
  lang: Language;
  t: TranslationDictionary;
  value: string;
  onChange: (dateStr: string) => void;
  hasError?: boolean;
}

function toIsoDate(year: number, monthZeroBased: number, day: number): string {
  return `${year}-${String(monthZeroBased + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function DateCalendarPicker({
  lang,
  t,
  value,
  onChange,
  hasError = false,
}: DateCalendarPickerProps) {
  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const [todayYear, todayMonth] = useMemo(() => {
    const [y, m] = todayIso.split('-').map(Number);
    return [y, m - 1] as const;
  }, [todayIso]);

  const monthOptions = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-CA' : 'en-CA', {
      month: 'long',
      year: 'numeric',
    });
    const list: { year: number; month: number; key: string; label: string }[] = [];
    for (let i = 0; i < 12; i += 1) {
      const d = new Date(todayYear, todayMonth + i, 1);
      const y = d.getFullYear();
      const m = d.getMonth();
      const labelRaw = formatter.format(d);
      const label = labelRaw.charAt(0).toUpperCase() + labelRaw.slice(1);
      list.push({ year: y, month: m, key: `${y}-${m}`, label });
    }
    return list;
  }, [lang, todayMonth, todayYear]);

  const [monthIndex, setMonthIndex] = useState(0);
  const activeMonth = monthOptions[monthIndex] ?? monthOptions[0];

  const weekdayLabels = useMemo(() => {
    return lang === 'fr'
      ? ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  }, [lang]);

  const calendarWeeks = useMemo(() => {
    const firstDay = new Date(activeMonth.year, activeMonth.month, 1).getDay();
    const daysInMonth = new Date(activeMonth.year, activeMonth.month + 1, 0).getDate();

    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDay; i += 1) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push(d);
    }
    while (cells.length % 7 !== 0) {
      cells.push(null);
    }

    const weeks: (number | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7));
    }
    return weeks;
  }, [activeMonth.month, activeMonth.year]);

  const formattedSelectedDate = useMemo(() => {
    if (!value) return null;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return value;
    const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    const formatted = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-CA' : 'en-CA', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(d);
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  }, [lang, value]);

  const fullDayFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(lang === 'fr' ? 'fr-CA' : 'en-CA', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    [lang],
  );

  return (
    <div
      data-testid="preferred-date-calendar"
      className={`flex h-full flex-col justify-between rounded-xl border bg-[#f8fbff] p-4 ${
        hasError ? 'border-red-400' : 'border-[#c8daee]'
      }`}
    >
      <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMonthIndex((idx) => Math.max(0, idx - 1))}
          disabled={monthIndex === 0}
          aria-label={t.calPrevMonth}
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#c8daee] bg-white text-[#0c2747] transition-colors hover:border-[#0284c7] hover:text-[#0284c7] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          <label htmlFor="calendar-month-select" className="sr-only">
            {t.calMonthSelectLabel}
          </label>
          <select
            id="calendar-month-select"
            value={monthIndex}
            onChange={(e) => setMonthIndex(Number(e.target.value))}
            aria-label={t.calMonthSelectLabel}
            className="min-h-[36px] cursor-pointer rounded-lg border border-[#c8daee] bg-white px-3 py-1.5 font-display text-sm font-bold text-[#0c2747] focus:border-[#0284c7] focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          >
            {monthOptions.map((opt, idx) => (
              <option key={opt.key} value={idx}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() =>
            setMonthIndex((idx) => Math.min(monthOptions.length - 1, idx + 1))
          }
          disabled={monthIndex === monthOptions.length - 1}
          aria-label={t.calNextMonth}
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#c8daee] bg-white text-[#0c2747] transition-colors hover:border-[#0284c7] hover:text-[#0284c7] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <table className="w-full border-collapse text-center" role="grid">
        <thead>
          <tr>
            {weekdayLabels.map((wd) => (
              <th
                key={wd}
                scope="col"
                className="pb-2 text-xs font-semibold uppercase tracking-wide text-[#475d77]"
              >
                {wd}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {calendarWeeks.map((week, wIdx) => (
            <tr key={wIdx}>
              {week.map((day, dIdx) => {
                if (day === null) {
                  return <td key={dIdx} className="p-0.5" />;
                }
                const iso = toIsoDate(activeMonth.year, activeMonth.month, day);
                const isPast = iso < todayIso;
                const isSelected = value === iso;
                const isToday = iso === todayIso;
                const ariaLabel = fullDayFormatter.format(
                  new Date(activeMonth.year, activeMonth.month, day),
                );

                return (
                  <td key={dIdx} className="p-0.5">
                    <button
                      type="button"
                      disabled={isPast}
                      aria-label={ariaLabel}
                      aria-pressed={isSelected}
                      data-date={iso}
                      onClick={() => onChange(iso)}
                      className={`mx-auto flex h-9 w-full max-w-[44px] items-center justify-center rounded-lg font-mono text-xs tabular-nums transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0284c7] sm:h-10 sm:text-sm ${
                        isPast
                          ? 'cursor-not-allowed text-slate-300'
                          : isSelected
                            ? 'cursor-pointer bg-[#0284c7] font-bold text-white shadow-sm'
                            : isToday
                              ? 'cursor-pointer border border-[#0284c7]/50 bg-sky-50 font-semibold text-[#0c2747] hover:bg-sky-100'
                              : 'cursor-pointer bg-white font-medium text-[#0c2340] hover:border hover:border-[#0284c7]/50 hover:bg-[#e8f3fd]'
                      }`}
                    >
                      {day}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#d5e3f2] pt-3 text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#475d77]">
          <Calendar className="h-3.5 w-3.5 text-[#0284c7]" aria-hidden="true" />
          <span>{formattedSelectedDate ? `${t.formDateSelected}:` : t.formDateNone}</span>
        </span>
        {formattedSelectedDate && (
          <span
            data-testid="selected-date-display"
            className="font-semibold text-[#0c2747]"
          >
            {formattedSelectedDate}
          </span>
        )}
      </div>
    </div>
  );
}
