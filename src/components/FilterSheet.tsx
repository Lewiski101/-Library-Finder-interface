import React, { useEffect } from 'react';
import {
  VolumeX,
  Volume2,
  Users,
  Zap,
  BatteryCharging,
  Presentation,
  Accessibility,
  X,
} from 'lucide-react';
import { FilterState, NoiseLevel } from '../types';
import { STUDY_SPACES, matchesFilters } from '../data/libraryData';

interface FilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onUpdateFilters: (next: FilterState) => void;
  onResetAll: () => void;
}

export const FilterSheet: React.FC<FilterSheetProps> = ({
  isOpen,
  onClose,
  filters,
  onUpdateFilters,
  onResetAll,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchingCount = STUDY_SPACES.filter((s) => matchesFilters(s, filters)).length;

  const noiseOptions: {
    id: NoiseLevel;
    label: string;
    db: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'silent', label: 'Silent', db: '<35 dB', icon: VolumeX },
    { id: 'moderate', label: 'Moderate', db: '35–55 dB', icon: Volume2 },
    { id: 'collaborative', label: 'Collab', db: '55+ dB', icon: Users },
  ];

  const amenityRows: {
    key: keyof Pick<
      FilterState,
      'requirePowerOutlet' | 'requireUsbC' | 'requireWhiteboard' | 'requireAccessible'
    >;
    label: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { key: 'requirePowerOutlet', label: 'Power Outlet at Desk', icon: Zap },
    { key: 'requireUsbC', label: 'USB-C Fast Charge', icon: BatteryCharging },
    { key: 'requireWhiteboard', label: 'Whiteboard', icon: Presentation },
    { key: 'requireAccessible', label: 'Wheelchair Accessible Desk', icon: Accessibility },
  ];

  const spaceTypes: { id: FilterState['spaceType']; label: string }[] = [
    { id: 'any', label: 'Any' },
    { id: 'solo', label: 'Solo Desk' },
    { id: 'pod', label: 'Group Pod' },
  ];

  return (
    <div
      className="fixed md:absolute inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[1px] sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-sheet-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md max-h-[82dvh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl border-t sm:border border-[#E4E4E7] hc-card shadow-2xl overflow-hidden"
      >
        {/* Drag Handle + Header */}
        <div className="px-5 pt-3 pb-3 border-b border-[#F4F4F5] shrink-0">
          <div className="w-10 h-1 bg-[#D4D4D8] rounded-full mx-auto mb-3" aria-hidden="true" />
          <div className="flex items-center justify-between">
            <h2 id="filter-sheet-title" className="text-lg font-bold text-[#111114]">
              Filter Spaces
            </h2>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onResetAll}
                className="text-xs font-semibold text-[#52525B] hover:text-[#111114] underline underline-offset-4 cursor-pointer"
              >
                Reset all
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close filters"
                className="w-7 h-7 rounded-full border border-[#E4E4E7] flex items-center justify-center text-[#52525B] hover:bg-[#F4F4F5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Filter Sections */}
        <div className="px-5 py-4 space-y-5 overflow-y-auto">
          {/* Section 1: Noise Level */}
          <div>
            <h3 className="text-xs font-bold text-[#111114] mb-2.5">Noise Level</h3>
            <div className="grid grid-cols-3 gap-2">
              {noiseOptions.map((opt) => {
                const Icon = opt.icon;
                const active = filters.noiseLevel === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onUpdateFilters({
                        ...filters,
                        noiseLevel: active ? 'any' : opt.id,
                      })
                    }
                    className={`flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-2xl border text-center transition-all cursor-pointer ${
                      active
                        ? 'border-2 border-[#111114] bg-[#F4F4F5] text-[#111114] shadow-xs'
                        : 'border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#A1A1AA]'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span className="text-xs font-bold leading-tight">{opt.label}</span>
                    <span className="text-[11px] text-[#71717A] hc-muted">{opt.db}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Power & Amenities */}
          <div>
            <h3 className="text-xs font-bold text-[#111114] mb-2.5">Power & Amenities</h3>
            <div className="space-y-2">
              {amenityRows.map((row) => {
                const Icon = row.icon;
                const checked = filters[row.key];
                return (
                  <label
                    key={row.key}
                    className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-2xl border cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#111114] bg-[#FAFAFA]'
                        : 'border-[#E4E4E7] bg-white hover:bg-[#FAFAFA]'
                    } hc-card`}
                  >
                    <span className="flex items-center gap-2.5 text-xs font-semibold text-[#111114]">
                      <Icon className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
                      <span>{row.label}</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        onUpdateFilters({ ...filters, [row.key]: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#111114] rounded cursor-pointer"
                    />
                  </label>
                );
              })}
            </div>
          </div>

          {/* Section 3: Space Type */}
          <div>
            <h3 className="text-xs font-bold text-[#111114] mb-2.5">Space Type</h3>
            <div className="grid grid-cols-3 gap-2">
              {spaceTypes.map((st) => {
                const active = filters.spaceType === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onUpdateFilters({ ...filters, spaceType: st.id })}
                    className={`py-2 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                      active
                        ? 'bg-[#111114] text-white border-[#111114]'
                        : 'bg-white text-[#52525B] border-[#E4E4E7] hover:border-[#111114]'
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 4: Max Occupancy */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-[#111114]">Max Occupancy</h3>
              <span className="text-xs font-semibold text-[#111114]">
                {filters.maxOccupancyPct === 100
                  ? 'Any occupancy'
                  : `Under ${filters.maxOccupancyPct}% full`}
              </span>
            </div>
            <input
              type="range"
              min={25}
              max={100}
              step={5}
              value={filters.maxOccupancyPct}
              aria-label="Maximum occupancy percentage"
              onChange={(e) =>
                onUpdateFilters({ ...filters, maxOccupancyPct: Number(e.target.value) })
              }
              className="w-full accent-[#111114] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#71717A] hc-muted mt-1">
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="p-4 border-t border-[#E4E4E7] bg-white shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3.5 rounded-full bg-[#111114] text-white text-sm font-bold hover:bg-black transition-colors cursor-pointer"
          >
            Show {matchingCount} Matching {matchingCount === 1 ? 'Space' : 'Spaces'}
          </button>
        </div>
      </div>
    </div>
  );
};
