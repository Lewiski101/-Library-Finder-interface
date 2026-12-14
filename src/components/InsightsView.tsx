import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Check,
  Volume2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { AccessibilityPrefs, FloorId, LayoutMode } from '../types';
import { FLOORS, HOURLY_FORECAST } from '../data/libraryData';

interface InsightsViewProps {
  layoutMode: LayoutMode;
  prefs: AccessibilityPrefs;
  onChangePrefs: (next: AccessibilityPrefs) => void;
  onReserveQuietWindow: () => void;
  onSelectFloor: (floorId: FloorId) => void;
  onOpenAccessibility: () => void;
}

export const InsightsView: React.FC<InsightsViewProps> = ({
  layoutMode,
  prefs,
  onChangePrefs,
  onReserveQuietWindow,
  onSelectFloor,
  onOpenAccessibility,
}) => {
  const [selectedHour, setSelectedHour] = useState<string>('2P');
  const activeHourItem =
    HOURLY_FORECAST.find((h) => h.hourLabel === selectedHour) ?? HOURLY_FORECAST[3];

  const barColor = (status: string, isSelected: boolean) => {
    if (isSelected) return 'bg-[#111114]';
    if (status === 'quiet') return 'bg-[#10B981] hover:bg-[#059669] pattern-quiet';
    if (status === 'moderate') return 'bg-[#D97706] hover:bg-[#B45309] pattern-moderate';
    return 'bg-[#DC2626] hover:bg-[#B91C1C] pattern-busy';
  };

  const floorStatusIcon = (status: string) => {
    if (status === 'quiet')
      return (
        <span className="w-5 h-5 rounded-full bg-[#047857] text-white flex items-center justify-center shrink-0">
          <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
        </span>
      );
    if (status === 'moderate')
      return (
        <span className="w-5 h-5 rounded-full bg-[#B45309] text-white flex items-center justify-center shrink-0">
          <Volume2 className="w-3 h-3 stroke-[2.2]" aria-hidden="true" />
        </span>
      );
    return (
      <span className="w-5 h-5 rounded-full bg-[#B91C1C] text-white flex items-center justify-center shrink-0">
        <AlertCircle className="w-3 h-3 stroke-[2.2]" aria-hidden="true" />
      </span>
    );
  };

  const scales: { id: AccessibilityPrefs['textScale']; label: string }[] = [
    { id: 'normal', label: 'Normal' },
    { id: 'large', label: 'Large' },
    { id: 'xl', label: 'XL' },
  ];

  const containerClass =
    layoutMode === 'desktop'
      ? 'max-w-6xl mx-auto px-6 py-6 space-y-5'
      : layoutMode === 'tablet'
        ? 'max-w-3xl mx-auto px-5 pt-4 pb-4 space-y-4'
        : 'px-4 pt-3 pb-4 space-y-4';

  return (
    <div className={containerClass}>
      {/* Header */}
      <header className="flex items-start justify-between gap-2">
        <div>
          <h1
            className={`font-display font-extrabold text-[#111114] ${
              layoutMode === 'mobile' ? 'text-xl' : 'text-2xl'
            }`}
          >
            Library Insights
          </h1>
          <p className="text-xs text-[#71717A] hc-muted">
            Main Library • Predictive Crowd Guide
          </p>
        </div>
        {layoutMode !== 'desktop' && (
          <button
            type="button"
            onClick={onOpenAccessibility}
            aria-label="Open accessibility and text size settings"
            className="w-8 h-8 rounded-full bg-white border border-[#E4E4E7] hc-card flex items-center justify-center text-xs font-bold text-[#111114] hover:bg-[#F4F4F5] shrink-0 cursor-pointer"
          >
            Aa
          </button>
        )}
      </header>

      <div
        className={
          layoutMode === 'desktop'
            ? 'grid grid-cols-12 gap-5 items-start'
            : 'grid grid-cols-1 gap-4'
        }
      >
        {/* Left Column: Quiet Window + Forecast Chart */}
        <div className={`${layoutMode === 'desktop' ? 'col-span-7' : ''} space-y-4`}>
          <section
            aria-label="Best quiet window recommendation"
            className="glass-card hc-card rounded-3xl border border-[#A7F3D0] p-4 md:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#047857]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Best Quiet Window Today</span>
              </span>
              <button
                type="button"
                onClick={onReserveQuietWindow}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#111114] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>Reserve Pod</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs md:text-sm font-semibold text-[#111114] mt-1.5 leading-relaxed">
              4:00 PM – 6:30 PM on Floor 3 (Est. 28% occupied, ~31 dB)
            </p>
          </section>

          <section
            aria-label="Hourly Occupancy Forecast"
            className="glass-card hc-card rounded-3xl border p-4 md:p-5"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="font-display text-sm md:text-base font-bold text-[#111114]">
                Hourly Occupancy Forecast
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#111114] text-white text-[11px] font-bold">
                {activeHourItem.isCurrent ? 'Now' : activeHourItem.hourLabel} •{' '}
                {activeHourItem.occupancyPct}%
              </span>
            </div>

            <div className="grid grid-cols-8 gap-1.5 md:gap-2.5 items-end h-28 md:h-36 pt-2">
              {HOURLY_FORECAST.map((item) => {
                const isSelected = item.hourLabel === selectedHour;
                return (
                  <button
                    key={item.hourLabel}
                    type="button"
                    onClick={() => setSelectedHour(item.hourLabel)}
                    aria-pressed={isSelected}
                    aria-label={`${item.fullTime}: ${item.occupancyPct}% occupied, ${item.noiseDb} decibels`}
                    className="flex flex-col items-center justify-end h-full group cursor-pointer"
                  >
                    <div className="w-full flex-1 flex items-end">
                      <div
                        className={`w-full rounded-t-lg transition-all ${barColor(
                          item.status,
                          isSelected
                        )}`}
                        style={{ height: `${Math.max(item.occupancyPct, 16)}%` }}
                      />
                    </div>
                    <span
                      className={`mt-1.5 text-[10px] md:text-[11px] ${
                        isSelected
                          ? 'font-extrabold text-[#111114]'
                          : 'font-medium text-[#71717A] hc-muted'
                      }`}
                    >
                      {item.hourLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-3 pt-2.5 border-t border-[#E4E4E7]/70 text-[11px] md:text-xs text-[#52525B] hc-muted">
              <strong className="text-[#111114]">{activeHourItem.fullTime}:</strong>{' '}
              {activeHourItem.note} (~{activeHourItem.noiseDb} dB)
            </p>
          </section>
        </div>

        {/* Right Column: Floor Comparison + Display & Accessibility */}
        <div className={`${layoutMode === 'desktop' ? 'col-span-5' : ''} space-y-4`}>
          <section aria-label="Floor Comparison" className="space-y-2">
            <h2 className="font-display text-sm font-bold text-[#111114]">
              Floor Comparison
            </h2>
            <div className="space-y-2">
              {FLOORS.slice(0, 4).map((floor) => (
                <button
                  key={floor.id}
                  type="button"
                  onClick={() => onSelectFloor(floor.id)}
                  className="w-full glass-card hc-card rounded-2xl border px-3.5 py-2.5 flex items-center justify-between gap-2 hover:border-[#111114] transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-center gap-2.5">
                    {floorStatusIcon(floor.status)}
                    <span className="text-xs font-bold text-[#111114]">
                      Floor {floor.id.replace('F', '')}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#71717A] hc-muted font-medium">
                    {floor.status === 'quiet'
                      ? 'Silent'
                      : floor.status === 'moderate'
                        ? 'Moderate'
                        : 'Busy'}{' '}
                    • {floor.noiseDb} dB • {floor.outletsFree} outlets
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section
            aria-label="Display and Accessibility Preferences"
            className="glass-card hc-card rounded-3xl border p-4 space-y-3"
          >
            <h2 className="font-display text-sm font-bold text-[#111114]">
              Display & Accessibility Preferences
            </h2>

            <div>
              <div className="text-[11px] font-semibold text-[#71717A] hc-muted mb-1.5">
                Text Size
              </div>
              <div className="grid grid-cols-3 gap-1.5 bg-[#F4F4F5] p-1 rounded-full border border-[#E4E4E7]">
                {scales.map((s) => {
                  const active = prefs.textScale === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangePrefs({ ...prefs, textScale: s.id })}
                      className={`py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111114] text-white'
                          : 'text-[#52525B] hover:text-[#111114]'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer">
              <span className="text-xs font-semibold text-[#111114]">
                High Contrast Mode (WCAG AAA)
              </span>
              <input
                type="checkbox"
                checked={prefs.highContrast}
                onChange={(e) =>
                  onChangePrefs({ ...prefs, highContrast: e.target.checked })
                }
                className="w-4 h-4 accent-[#111114] rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer">
              <span className="text-xs font-semibold text-[#111114]">
                Color-Blind Safe Patterns
              </span>
              <input
                type="checkbox"
                checked={prefs.patternMode}
                onChange={(e) =>
                  onChangePrefs({ ...prefs, patternMode: e.target.checked })
                }
                className="w-4 h-4 accent-[#111114] rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer">
              <span className="text-xs font-semibold text-[#111114]">
                Reduced Motion &amp; Pause Auto-Updates
              </span>
              <input
                type="checkbox"
                checked={prefs.reducedMotion}
                onChange={(e) =>
                  onChangePrefs({ ...prefs, reducedMotion: e.target.checked })
                }
                className="w-4 h-4 accent-[#111114] rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer">
              <span className="text-xs font-semibold text-[#111114]">
                Voice Read-Aloud (Assistive TTS)
              </span>
              <input
                type="checkbox"
                checked={prefs.voiceAssist}
                onChange={(e) =>
                  onChangePrefs({ ...prefs, voiceAssist: e.target.checked })
                }
                className="w-4 h-4 accent-[#111114] rounded cursor-pointer"
              />
            </label>

            {prefs.patternMode && (
              <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-[#F4F4F5] px-3 py-2 text-[11px] font-medium text-[#111114]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-3 rounded bg-[#047857] pattern-quiet inline-block" aria-hidden="true" />
                  <span>Dots: Quiet</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-3 rounded bg-[#B45309] pattern-moderate inline-block" aria-hidden="true" />
                  <span>Stripes: Moderate</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-3 rounded bg-[#B91C1C] pattern-busy inline-block" aria-hidden="true" />
                  <span>Hatch: Busy</span>
                </span>
              </div>
            )}

            <div className="flex items-center gap-2 rounded-2xl bg-[#F4F4F5] px-3 py-2 text-[11px] text-[#52525B] hc-muted">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[#047857]" aria-hidden="true" />
              <span>Anonymous occupancy sensors — no personal tracking</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
