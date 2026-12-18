import { AlertCircle, Clock, Sun, Sunrise } from 'lucide-react';
import type { TranslationDictionary } from '../data/translations';
import {
  DAYTIME_TIME_SLOTS,
  MORNING_TIME_SLOTS,
  formatTimeSlot,
  hasEarlyMorningSelection,
  isEarlyMorningSlot,
  type Language,
} from '../utils/pricing';

interface TimeSlotPickerProps {
  lang: Language;
  t: TranslationDictionary;
  selectedSlots: string[];
  onToggleSlot: (slot: string) => void;
  onClear: () => void;
  hasError?: boolean;
}

export function TimeSlotPicker({
  lang,
  t,
  selectedSlots,
  onToggleSlot,
  onClear,
  hasError = false,
}: TimeSlotPickerProps) {
  const selectedSet = new Set(selectedSlots);
  const earlySelected = hasEarlyMorningSelection(selectedSlots);

  const formattedSelected = selectedSlots.map((slot) => formatTimeSlot(slot, lang));

  return (
    <div
      data-testid="preferred-time-picker"
      className={`rounded-xl border bg-[#f8fbff] p-4 ${
        hasError ? 'border-red-400' : 'border-[#c8daee]'
      }`}
    >
      <div className="space-y-3.5">
        {/* Explanation right above the hours */}
        <div className="rounded-lg border border-sky-200 bg-[#eef6fd] px-3.5 py-2.5 text-xs leading-relaxed text-[#0c2747]">
          <p>{t.timePriorNotice}</p>
          <p className="mt-1 font-semibold text-[#0284c7]">{t.timeMultiHint}</p>
        </div>

        <div className="text-sm font-bold text-[#0c2747]">{t.timeDoneAtLabel}</div>

        {/* Morning Section (6:30 AM – 8:30 AM) */}
        <div className="rounded-lg border border-amber-300/80 bg-amber-50/60 p-3">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-950">
              <Sunrise className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
              <span>{t.timeMorningHeader}</span>
            </span>
            <span className="rounded border border-amber-300 bg-white px-2 py-0.5 text-[11px] font-bold text-amber-900">
              {t.timeMorningBadge}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
            {MORNING_TIME_SLOTS.map((slot) => {
              const active = selectedSet.has(slot);
              const isEarly = isEarlyMorningSlot(slot);
              return (
                <button
                  key={slot}
                  type="button"
                  data-slot={slot}
                  aria-pressed={active}
                  onClick={() => onToggleSlot(slot)}
                  className={`flex min-h-[42px] cursor-pointer flex-col items-center justify-center rounded-md border px-2 py-1 font-mono text-xs font-semibold tabular-nums transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-1 ${
                    isEarly
                      ? active
                        ? 'border-amber-700 bg-amber-600 text-white shadow-sm focus-visible:outline-amber-600'
                        : 'border-amber-400 bg-white text-amber-950 hover:border-amber-600 hover:bg-amber-100/70 focus-visible:outline-amber-600'
                      : active
                        ? 'border-[#0284c7] bg-[#0284c7] text-white shadow-sm focus-visible:outline-[#0284c7]'
                        : 'border-[#c8daee] bg-white text-[#0c2340] hover:border-[#0284c7]/60 hover:bg-[#e8f3fd] focus-visible:outline-[#0284c7]'
                  }`}
                >
                  <span>{formatTimeSlot(slot, lang)}</span>
                  {isEarly && (
                    <span
                      className={`font-sans text-[10px] font-bold leading-tight ${
                        active ? 'text-amber-100' : 'text-amber-700'
                      }`}
                    >
                      {t.timeEarlyTag}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Standard Daytime & Evening Section (9:00 AM - 8:00 PM) */}
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0c2747]">
              <Sun className="h-3.5 w-3.5 text-[#0284c7]" aria-hidden="true" />
              <span>{t.timeDayHeader}</span>
            </span>
            <span className="text-[11px] font-semibold text-[#475d77]">
              {t.timeDayBadge}
            </span>
          </div>

          <div className="grid max-h-[240px] grid-cols-3 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-4 md:grid-cols-5">
            {DAYTIME_TIME_SLOTS.map((slot) => {
              const active = selectedSet.has(slot);
              return (
                <button
                  key={slot}
                  type="button"
                  data-slot={slot}
                  aria-pressed={active}
                  onClick={() => onToggleSlot(slot)}
                  className={`min-h-[36px] cursor-pointer rounded-md border px-1.5 py-1 font-mono text-[11px] font-semibold tabular-nums transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0284c7] sm:text-xs ${
                    active
                      ? 'border-[#0284c7] bg-[#0284c7] text-white shadow-sm'
                      : 'border-[#c8daee] bg-white text-[#0c2340] hover:border-[#0284c7]/60 hover:bg-[#e8f3fd]'
                  }`}
                >
                  {formatTimeSlot(slot, lang)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-3 space-y-2 border-t border-[#d5e3f2] pt-3 text-xs">
        {earlySelected && (
          <div
            data-testid="early-morning-warning"
            className="flex items-start gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[11px] font-semibold text-amber-950"
          >
            <AlertCircle
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <span>{t.timeEarlyActiveWarning}</span>
          </div>
        )}

        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-1.5 font-medium text-[#475d77]">
            <Clock
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284c7]"
              aria-hidden="true"
            />
            <span data-testid="selected-time-display" className="leading-snug">
              {formattedSelected.length > 0 ? (
                <>
                  <span className="font-semibold text-[#0c2747]">
                    {t.timeSelectedLabel} ({formattedSelected.length}):
                  </span>{' '}
                  <span className="text-[#0c2340]">
                    {formattedSelected.join(', ')}
                  </span>
                </>
              ) : (
                t.timeSelectedNone
              )}
            </span>
          </div>

          {selectedSlots.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="shrink-0 cursor-pointer font-semibold text-[#0284c7] hover:underline"
            >
              {t.timeClearBtn}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
