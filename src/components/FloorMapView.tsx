import React, { useState } from 'react';
import {
  ChevronRight,
  Zap,
  Accessibility,
  Plus,
  Minus,
  Crosshair,
  ArrowUpDown,
  Lock,
} from 'lucide-react';
import { FloorId, LayoutMode, StudySpace } from '../types';
import { FLOORS, STUDY_SPACES, getFloorById } from '../data/libraryData';
import { SpaceStatusBadge } from './StatusBadge';

interface FloorMapViewProps {
  layoutMode: LayoutMode;
  selectedFloor: FloorId;
  onSelectFloor: (floor: FloorId) => void;
  selectedSpaceId: string;
  onSelectSpace: (spaceId: string) => void;
  onBookSpace: (space: StudySpace) => void;
  onOpenAccessibility: () => void;
}

export const FloorMapView: React.FC<FloorMapViewProps> = ({
  layoutMode,
  selectedFloor,
  onSelectFloor,
  selectedSpaceId,
  onSelectSpace,
  onBookSpace,
  onOpenAccessibility,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const floorInfo = getFloorById(selectedFloor);
  const floorSpaces = STUDY_SPACES.filter((s) => s.floorId === selectedFloor);
  const selectedSpace =
    floorSpaces.find((s) => s.id === selectedSpaceId) ??
    floorSpaces.find((s) => s.status === 'available') ??
    floorSpaces[0];

  const floorOrder: FloorId[] = ['F1', 'F2', 'F3', 'F4'];

  const handleFloorSwitch = (f: FloorId) => {
    onSelectFloor(f);
    const spacesOnNext = STUDY_SPACES.filter((s) => s.floorId === f);
    const preferred =
      spacesOnNext.find((s) => s.isGroupPod && s.status === 'available') ?? spacesOnNext[0];
    if (preferred) onSelectSpace(preferred.id);
    setZoom(1);
  };

  const spaceBoxStyle = (space: StudySpace, isSelected: boolean) => {
    const baseRing = isSelected
      ? 'ring-2 ring-[#111114] border-[#111114] shadow-md'
      : 'border';
    if (space.status === 'available') {
      return `${baseRing} bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46] pattern-zone-quiet`;
    }
    if (space.status === 'filling_fast') {
      return `${baseRing} bg-[#FFFBEB] border-[#FCD34D] text-[#92400E] pattern-zone-moderate`;
    }
    return `${baseRing} bg-hatched border-[#D4D4D8] text-[#52525B] pattern-zone-busy`;
  };

  const containerClass =
    layoutMode === 'desktop'
      ? 'max-w-6xl mx-auto px-6 py-6 space-y-4'
      : layoutMode === 'tablet'
        ? 'max-w-3xl mx-auto px-5 pt-4 pb-4 space-y-4'
        : 'px-4 pt-3 pb-4 space-y-3';

  return (
    <div className={containerClass}>
      {/* Header + Breadcrumb */}
      <header className="flex items-start justify-between gap-2">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1 text-[11px] text-[#71717A] hc-muted"
          >
            <span>Main Library</span>
            <ChevronRight className="w-3 h-3" aria-hidden="true" />
            <span className="font-semibold text-[#111114]">
              Floor {selectedFloor.replace('F', '')}
            </span>
          </nav>
          <h1
            className={`font-display font-extrabold text-[#111114] mt-0.5 ${
              layoutMode === 'mobile' ? 'text-lg' : 'text-2xl'
            }`}
          >
            {floorInfo.title}
          </h1>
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

      {/* Segmented Floor Switcher + Legend */}
      <div
        className={`flex gap-2.5 ${
          layoutMode === 'desktop'
            ? 'flex-row items-center justify-between'
            : 'flex-col'
        }`}
      >
        <div
          role="tablist"
          aria-label="Library floors"
          className={`grid grid-cols-4 gap-1.5 bg-white/90 p-1 rounded-full border border-[#E7E3F8] hc-card ${
            layoutMode === 'desktop' ? 'w-80' : 'w-full'
          }`}
        >
          {floorOrder.map((fid) => {
            const active = selectedFloor === fid;
            const info = FLOORS.find((fl) => fl.id === fid);
            return (
              <button
                key={fid}
                type="button"
                role="tab"
                aria-selected={active}
                title={info?.title}
                onClick={() => handleFloorSwitch(fid)}
                className={`py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111114] text-white'
                    : 'text-[#52525B] hover:text-[#111114] hc-muted'
                }`}
              >
                {fid}
              </button>
            );
          })}
        </div>

        <div
          aria-label="Map legend"
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#52525B] hc-muted px-0.5"
        >
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" aria-hidden="true" />
            <span>Available</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rotate-45 bg-[#D97706] inline-block scale-75" aria-hidden="true" />
            <span>Filling Fast</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-hatched border border-[#A1A1AA]" aria-hidden="true" />
            <span>Occupied</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Zap className="w-3 h-3 text-[#111114]" aria-hidden="true" />
            <span>Outlets</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Accessibility className="w-3 h-3 text-[#111114]" aria-hidden="true" />
            <span>Accessible</span>
          </span>
        </div>
      </div>

      {/* Main Split: 12-Col on Desktop, 1-Col on Mobile & Tablet */}
      <div
        className={
          layoutMode === 'desktop'
            ? 'grid grid-cols-12 gap-4 items-start'
            : 'grid grid-cols-1 gap-4'
        }
      >
        {/* Interactive 2D Architectural Floor Map Viewport */}
        <div
          className={`${
            layoutMode === 'desktop' ? 'col-span-7 p-4' : 'p-3'
          } relative glass-card hc-card rounded-3xl border`}
        >
          <div
            className={`relative w-full rounded-2xl border border-[#F4F4F5] overflow-hidden bg-[#FAFAFA] ${
              layoutMode === 'desktop' ? 'h-[380px]' : 'h-[310px]'
            }`}
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-60"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #EFEFEF 1px, transparent 1px), linear-gradient(to bottom, #EFEFEF 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            <div
              className="relative w-full h-full transition-transform duration-200 origin-center"
              style={{ transform: `scale(${zoom})` }}
            >
              {selectedFloor === 'F3' ? (
                <div className="absolute left-[4%] top-[80%] w-[54%] h-[14%] flex gap-2">
                  <div className="flex-1 rounded-xl border border-dashed border-[#D4D4D8] bg-white/80 flex items-center justify-center gap-1 text-[10px] font-semibold text-[#71717A]">
                    <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                    <span>Lift</span>
                  </div>
                  <div className="flex-1 rounded-xl border border-dashed border-[#D4D4D8] bg-white/80 flex items-center justify-center text-[10px] font-semibold text-[#71717A]">
                    Stairs
                  </div>
                </div>
              ) : (
                <div className="absolute left-[4%] top-[80%] w-[54%] h-[14%] flex gap-2">
                  <div className="flex-1 rounded-xl border border-dashed border-[#D4D4D8] bg-white/80 flex items-center justify-center gap-1 text-[10px] font-semibold text-[#71717A]">
                    <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                    <span>Lift & Stairs</span>
                  </div>
                </div>
              )}

              <div
                className="absolute left-[49%] top-[73%] flex items-center gap-1 pointer-events-none z-10"
                aria-hidden="true"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#111114] ring-4 ring-[#111114]/15" />
              </div>

              {floorSpaces.map((space) => {
                const isSelected = selectedSpace?.id === space.id;
                const isSlimBanner = space.mapRect.h <= 13;
                const statusText =
                  space.status === 'available'
                    ? isSelected
                      ? 'Selected'
                      : 'Available'
                    : space.status === 'filling_fast'
                      ? 'Filling Fast'
                      : 'Occupied';
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => onSelectSpace(space.id)}
                    aria-pressed={isSelected}
                    aria-label={`${space.name}, ${space.status.replace('_', ' ')}, ${space.noiseDb} decibels`}
                    style={{
                      left: `${space.mapRect.x}%`,
                      top: `${space.mapRect.y}%`,
                      width: `${space.mapRect.w}%`,
                      height: `${space.mapRect.h}%`,
                    }}
                    className={`absolute rounded-xl px-2 py-1 flex ${
                      isSlimBanner
                        ? 'flex-row items-center justify-between gap-2'
                        : 'flex-col justify-between'
                    } text-left transition-all cursor-pointer ${spaceBoxStyle(
                      space,
                      isSelected
                    )}`}
                  >
                    <div className="flex items-center justify-between gap-1 w-full min-w-0">
                      <span className="text-[10px] md:text-[11px] font-bold leading-tight truncate">
                        {isSlimBanner ? `${space.shortCode} • ${statusText}` : space.shortCode}
                      </span>
                      <span className="flex items-center gap-0.5 shrink-0">
                        {space.outletsCount > 0 && (
                          <Zap className="w-2.5 h-2.5 opacity-80" aria-hidden="true" />
                        )}
                        {space.isAccessible && (
                          <Accessibility className="w-2.5 h-2.5 opacity-80" aria-hidden="true" />
                        )}
                        {space.status === 'occupied' && (
                          <Lock className="w-2.5 h-2.5 opacity-80" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                    {!isSlimBanner && (
                      <div className="text-[9px] md:text-[10px] font-medium opacity-85 truncate">
                        {statusText}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Map Zoom Controls */}
            <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 bg-white/95 backdrop-blur-xs border border-[#E4E4E7] rounded-full px-1.5 py-1 shadow-xs">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.35, +(z + 0.15).toFixed(2)))}
                aria-label="Zoom in floor map"
                className="w-6 h-6 rounded-full flex items-center justify-center text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
                aria-label="Zoom out floor map"
                className="w-6 h-6 rounded-full flex items-center justify-center text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Recenter floor map"
                className="w-6 h-6 rounded-full flex items-center justify-center text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
              >
                <Crosshair className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Details Column */}
        <div className={`${layoutMode === 'desktop' ? 'col-span-5' : ''} space-y-3`}>
          {selectedSpace && (
            <section
              aria-label="Selected study space details"
              className="glass-card hc-card rounded-3xl border p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-display text-[15px] md:text-base font-bold text-[#111114] leading-snug">
                    {selectedSpace.name} • {selectedSpace.zoneLabel}
                  </h2>
                  <p className="text-xs text-[#71717A] hc-muted mt-1">
                    {selectedSpace.capacityMin === selectedSpace.capacityMax
                      ? `${selectedSpace.capacityMax} seat`
                      : `${selectedSpace.capacityMin}–${selectedSpace.capacityMax} seats`}{' '}
                    • {selectedSpace.noiseDb} dB • {selectedSpace.outletsCount} Outlets
                    {selectedSpace.hasWhiteboard ? ' • Whiteboard' : ''}
                  </p>
                </div>
                <SpaceStatusBadge
                  status={selectedSpace.status}
                  labelOverride={
                    selectedSpace.status === 'available' ? 'Available Now' : undefined
                  }
                />
              </div>

              {selectedSpace.status === 'occupied' ? (
                <button
                  type="button"
                  onClick={() => onBookSpace(selectedSpace)}
                  className="mt-3.5 w-full py-3 rounded-full border border-[#111114] bg-white text-[#111114] text-xs font-bold hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                >
                  Reserve Next Slot ({selectedSpace.nextAvailableSlot ?? '5:00 PM'})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onBookSpace(selectedSpace)}
                  className="mt-3.5 w-full py-3 rounded-full bg-[#111114] text-white text-xs font-bold hover:bg-black transition-colors cursor-pointer"
                >
                  Book {selectedSpace.shortCode}
                </button>
              )}
            </section>
          )}

          {/* Desktop Floor Spaces Directory */}
          {layoutMode !== 'mobile' && (
            <section
              aria-label="All spaces on this floor"
              className="glass-card hc-card rounded-3xl border p-4 space-y-2"
            >
              <h3 className="text-xs font-bold text-[#111114]">
                Zones on {floorInfo.shortLabel} ({floorSpaces.length})
              </h3>
              <div className="space-y-1.5 max-h-56 overflow-y-auto">
                {floorSpaces.map((sp) => {
                  const active = selectedSpace?.id === sp.id;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => onSelectSpace(sp.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl border flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                        active
                          ? 'border-[#111114] bg-[#F4F4F5] font-bold'
                          : 'border-[#E4E4E7] bg-white hover:bg-[#FAFAFA]'
                      }`}
                    >
                      <span className="truncate text-[#111114]">{sp.name}</span>
                      <SpaceStatusBadge status={sp.status} />
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
