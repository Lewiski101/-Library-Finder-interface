import React, { useEffect, useRef } from 'react';
import {
  X,
  ShieldCheck,
  Eye,
  Type,
  Grid,
  Volume2,
  PauseCircle,
  Keyboard,
} from 'lucide-react';
import { AccessibilityPrefs } from '../types';

interface AccessibilityDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  prefs: AccessibilityPrefs;
  onChangePrefs: (next: AccessibilityPrefs) => void;
  onSpeakNow: () => void;
}

export const AccessibilityDrawer: React.FC<AccessibilityDrawerProps> = ({
  isOpen,
  onClose,
  prefs,
  onChangePrefs,
  onSpeakNow,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const scales: { id: AccessibilityPrefs['textScale']; label: string; sample: string }[] = [
    { id: 'normal', label: 'Normal', sample: '100%' },
    { id: 'large', label: 'Large', sample: '114%' },
    { id: 'xl', label: 'XL', sample: '126%' },
  ];

  return (
    <div
      className="fixed md:absolute inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[1px] sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="a11y-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md max-h-[85%] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl border-t sm:border border-[#E4E4E7] hc-card p-5 pb-6 shadow-2xl animate-in"
      >
        <div className="w-10 h-1 bg-[#D4D4D8] rounded-full mx-auto mb-4" aria-hidden="true" />
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 id="a11y-drawer-title" className="text-base font-bold text-[#111114]">
              Display & Accessibility
            </h2>
            <p className="text-xs text-[#71717A] hc-muted">
              WCAG 2.2 POUR &amp; Assistive Tech Controls
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close accessibility settings"
            className="w-8 h-8 rounded-full border border-[#E4E4E7] flex items-center justify-center text-[#52525B] hover:bg-[#F4F4F5] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Text Size Control */}
        <div className="mb-3.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111114] mb-2">
            <Type className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Text Size</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 bg-[#F4F4F5] p-1 rounded-xl border border-[#E4E4E7]">
            {scales.map((s) => {
              const active = prefs.textScale === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onChangePrefs({ ...prefs, textScale: s.id })}
                  aria-pressed={active}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#111114] text-white shadow-sm'
                      : 'text-[#52525B] hover:text-[#111114]'
                  }`}
                >
                  {s.label} <span className="opacity-75 font-normal">({s.sample})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* High Contrast Toggle */}
        <label className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-[#E4E4E7] hc-card mb-2 cursor-pointer hover:bg-[#FAFAFA]">
          <div className="flex items-start gap-2.5">
            <Eye className="w-4 h-4 mt-0.5 text-[#111114]" aria-hidden="true" />
            <div>
              <div className="text-xs font-semibold text-[#111114]">
                High Contrast Mode (WCAG AAA)
              </div>
              <div className="text-[11px] text-[#71717A] hc-muted">
                Stronger borders, pure black text &amp; bold focus rings
              </div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={prefs.highContrast}
            onChange={(e) => onChangePrefs({ ...prefs, highContrast: e.target.checked })}
            className="w-5 h-5 accent-[#111114] rounded cursor-pointer"
          />
        </label>

        {/* Color-Blind Safe Pattern Mode */}
        <label className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-[#E4E4E7] hc-card mb-2 cursor-pointer hover:bg-[#FAFAFA]">
          <div className="flex items-start gap-2.5">
            <Grid className="w-4 h-4 mt-0.5 text-[#111114]" aria-hidden="true" />
            <div>
              <div className="text-xs font-semibold text-[#111114]">
                Color-Blind Safe Patterns
              </div>
              <div className="text-[11px] text-[#71717A] hc-muted">
                Dots, stripes &amp; hatch textures on bars &amp; floor map
              </div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={prefs.patternMode}
            onChange={(e) => onChangePrefs({ ...prefs, patternMode: e.target.checked })}
            className="w-5 h-5 accent-[#111114] rounded cursor-pointer"
          />
        </label>

        {/* Reduced Motion */}
        <label className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-[#E4E4E7] hc-card mb-2 cursor-pointer hover:bg-[#FAFAFA]">
          <div className="flex items-start gap-2.5">
            <PauseCircle className="w-4 h-4 mt-0.5 text-[#111114]" aria-hidden="true" />
            <div>
              <div className="text-xs font-semibold text-[#111114]">
                Reduced Motion &amp; Pause Auto-Updates
              </div>
              <div className="text-[11px] text-[#71717A] hc-muted">
                Disables animations &amp; pauses live occupancy polling
              </div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={prefs.reducedMotion}
            onChange={(e) => onChangePrefs({ ...prefs, reducedMotion: e.target.checked })}
            className="w-5 h-5 accent-[#111114] rounded cursor-pointer"
          />
        </label>

        {/* Assistive Voice Read-Aloud (Web Speech TTS) */}
        <div className="p-3 rounded-2xl border border-[#E4E4E7] hc-card mb-3 space-y-2">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div className="flex items-start gap-2.5">
              <Volume2 className="w-4 h-4 mt-0.5 text-[#111114]" aria-hidden="true" />
              <div>
                <div className="text-xs font-semibold text-[#111114]">
                  Voice Read-Aloud (Assistive TTS)
                </div>
                <div className="text-[11px] text-[#71717A] hc-muted">
                  Speaks page summaries for screen-reader &amp; low-vision users
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={prefs.voiceAssist}
              onChange={(e) => onChangePrefs({ ...prefs, voiceAssist: e.target.checked })}
              className="w-5 h-5 accent-[#111114] rounded cursor-pointer"
            />
          </label>
          <button
            type="button"
            onClick={onSpeakNow}
            className="w-full py-2 rounded-full bg-[#111114] text-white text-xs font-bold hover:bg-black cursor-pointer"
          >
            Read Current Screen Aloud
          </button>
        </div>

        {/* Keyboard Shortcuts Legend (Shneiderman #2) */}
        <div className="rounded-xl bg-[#F4F4F5] p-3 text-[11px] text-[#52525B] hc-muted space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-[#111114]">
            <Keyboard className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Keyboard Shortcuts</span>
          </div>
          <div>Alt+1..4 Switch Tabs • / Focus Search • Esc Close Modals</div>
          <div className="flex items-start gap-1.5 pt-1 border-t border-[#E4E4E7]">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#047857] mt-0.5" aria-hidden="true" />
            <span>Anonymous occupancy sensors — zero personal tracking.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
