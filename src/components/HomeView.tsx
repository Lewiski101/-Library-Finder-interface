import React, { useRef, useState } from 'react';
import {
  BookOpen,
  Bell,
  Search,
  SlidersHorizontal,
  VolumeX,
  Users,
  Coffee,
  Zap,
  Accessibility,
  X,
  ArrowRight,
  Sparkles,
  Clock,
  Wifi,
  RotateCcw,
} from 'lucide-react';
import { FilterState, FloorId, LayoutMode, StudentProfile, StudySpace, TabId } from '../types';
import {
  DEFAULT_FILTERS,
  FLOORS,
  STUDY_SPACES,
  countActiveFilterConstraints,
  floorMatchesFilters,
  matchesFilters,
} from '../data/libraryData';
import { FloorStatusBadge, SpaceStatusBadge, getOccupancyBarColor } from './StatusBadge';
import { LiveOccupancyCard } from './LiveOccupancyCard';
import { HomeFooter } from './HomeFooter';

interface HomeViewProps {
  layoutMode: LayoutMode;
  student: StudentProfile | null;
  reducedMotion?: boolean;
  filters: FilterState;
  onUpdateFilters: (next: FilterState) => void;
  onResetAllFilters: () => void;
  onOpenFilterSheet: () => void;
  onOpenFloorMap: (floorId?: FloorId, spaceId?: string) => void;
  onBookSpace: (space: StudySpace) => void;
  onNavigateTab: (tab: TabId) => void;
  onOpenAccessibility: () => void;
  onOpenNotifications: () => void;
  unreadNotifications: number;
}

export const HomeView: React.FC<HomeViewProps> = ({
  layoutMode,
  student,
  reducedMotion = false,
  filters,
  onUpdateFilters,
  onResetAllFilters,
  onOpenFilterSheet,
  onOpenFloorMap,
  onBookSpace,
  onNavigateTab,
  onOpenAccessibility,
  onOpenNotifications,
  unreadNotifications,
}) => {
  const [searchAnimNonce, setSearchAnimNonce] = useState<number>(0);
  const resultsRef = useRef<HTMLElement | null>(null);

  const activeFilterCount = countActiveFilterConstraints(filters);
  const hasSearchOrFilter = activeFilterCount > 0 || filters.searchQuery.trim().length > 0;

  const visibleFloors = FLOORS.filter((f) => floorMatchesFilters(f, filters));
  const matchingSpaces = STUDY_SPACES.filter((s) => matchesFilters(s, filters));
  const isAllSpaces = !hasSearchOrFilter;

  const featuredReadyPods = STUDY_SPACES.filter(
    (s) => s.status === 'available' && (s.isGroupPod || s.category === 'carrel')
  ).slice(0, 3);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchAnimNonce((n) => n + 1);
    window.requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const quickChips: {
    id: string;
    label: string;
    icon?: React.FC<{ className?: string }>;
    isActive: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'all',
      label: 'All Spaces',
      isActive: isAllSpaces,
      onClick: onResetAllFilters,
    },
    {
      id: 'silent',
      label: 'Silent <35 dB',
      icon: VolumeX,
      isActive: filters.noiseLevel === 'silent',
      onClick: () =>
        onUpdateFilters({
          ...filters,
          noiseLevel: filters.noiseLevel === 'silent' ? 'any' : 'silent',
        }),
    },
    {
      id: 'outlets',
      label: 'Power Outlets',
      icon: Zap,
      isActive: filters.requirePowerOutlet,
      onClick: () =>
        onUpdateFilters({
          ...filters,
          requirePowerOutlet: !filters.requirePowerOutlet,
        }),
    },
    {
      id: 'pods',
      label: 'Group Pods',
      icon: Users,
      isActive: filters.spaceType === 'pod',
      onClick: () =>
        onUpdateFilters({
          ...filters,
          spaceType: filters.spaceType === 'pod' ? 'any' : 'pod',
        }),
    },
    {
      id: 'accessible',
      label: 'Accessible',
      icon: Accessibility,
      isActive: filters.requireAccessible,
      onClick: () =>
        onUpdateFilters({
          ...filters,
          requireAccessible: !filters.requireAccessible,
        }),
    },
  ];

  const floorIcon = (id: FloorId) => {
    if (id === 'F3' || id === 'F4') return VolumeX;
    if (id === 'F2') return Users;
    return Coffee;
  };

  // Strict layoutMode-based container & grid classes (tight pb-4 since BottomNav is a flex sibling)
  const containerClass =
    layoutMode === 'desktop'
      ? 'max-w-6xl mx-auto px-6 py-6 space-y-6'
      : layoutMode === 'tablet'
        ? 'max-w-3xl mx-auto px-5 pt-4 pb-4 space-y-5'
        : 'px-4 pt-3 pb-4 space-y-4';

  const heroGridClass =
    layoutMode === 'desktop'
      ? 'grid grid-cols-12 gap-6 items-start'
      : 'grid grid-cols-1 gap-4';

  const resultsGridClass =
    layoutMode === 'desktop'
      ? 'grid grid-cols-3 gap-3'
      : layoutMode === 'tablet'
        ? 'grid grid-cols-2 gap-3'
        : 'grid grid-cols-1 gap-2.5';

  const readyPodsGridClass =
    layoutMode === 'desktop'
      ? 'grid grid-cols-3 gap-3'
      : layoutMode === 'tablet'
        ? 'grid grid-cols-2 gap-3'
        : 'grid grid-cols-1 gap-2.5';

  const floorsGridClass =
    layoutMode === 'mobile' ? 'grid grid-cols-1 gap-2.5' : 'grid grid-cols-2 gap-3';

  const facilitiesGridClass =
    layoutMode === 'desktop'
      ? 'grid grid-cols-4 gap-3'
      : layoutMode === 'tablet'
        ? 'grid grid-cols-2 gap-3'
        : 'grid grid-cols-1 gap-2.5';

  return (
    <div className={containerClass}>
      {/* Compact Top Header on Mobile & Tablet (Desktop uses TopNav) */}
      {layoutMode !== 'desktop' && (
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#111114] text-white flex items-center justify-center shadow-xs">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <span className="font-display text-[17px] font-bold tracking-tight text-[#111114] block leading-none">
                StudySpot
              </span>
              {layoutMode === 'tablet' && (
                <span className="text-[10px] font-medium text-[#71717A] hc-muted">
                  Main Library
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenAccessibility}
              aria-label="Open accessibility and text size settings"
              className="w-8 h-8 rounded-full bg-white/90 border border-[#E7E3F8] hc-card flex items-center justify-center text-xs font-bold text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
            >
              Aa
            </button>
            <button
              type="button"
              onClick={onOpenNotifications}
              aria-label={`Notifications${unreadNotifications > 0 ? `, ${unreadNotifications} unread` : ''}`}
              className="relative w-8 h-8 rounded-full bg-white/90 border border-[#E7E3F8] hc-card flex items-center justify-center text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
            >
              <Bell className="w-4 h-4" aria-hidden="true" />
              {unreadNotifications > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#111114] ring-2 ring-white" />
              )}
            </button>
            {student && (
              <div
                title={`${student.fullName} (${student.admissionNumber})`}
                className="w-8 h-8 rounded-full bg-[#111114] text-white text-xs font-bold flex items-center justify-center border border-[#E7E3F8]"
              >
                {student.initials}
              </div>
            )}
          </div>
        </header>
      )}

      {/* Hero + AJAX Live Occupancy Card */}
      <div className={heroGridClass}>
        <div className={`${layoutMode === 'desktop' ? 'col-span-7' : ''} space-y-3.5`}>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#E7E3F8] hc-card px-3 py-1 text-[11px] font-semibold text-[#52525B] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span>Main Library • Live Occupancy</span>
            </div>
            <h1
              className={`font-display leading-[1.16] font-extrabold tracking-tight text-[#111114] ${
                layoutMode === 'desktop'
                  ? 'text-[34px]'
                  : layoutMode === 'tablet'
                    ? 'text-[30px]'
                    : 'text-[24px]'
              }`}
            >
              {layoutMode === 'mobile' ? (
                <>
                  Hey, Let&apos;s find your
                  <br />
                  focus spot.
                </>
              ) : (
                "Hey, Let's find your focus spot."
              )}
            </h1>
            <p className="mt-1.5 text-xs text-[#52525B] hc-muted">
              Check real-time floor quietness, power outlets, and book pods instantly.
            </p>
          </div>

          {/* Functional Search Form (Press Enter or click Search to slide results into view) */}
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[#71717A] absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="home-search-input"
              type="search"
              value={filters.searchQuery}
              onChange={(e) => onUpdateFilters({ ...filters, searchQuery: e.target.value })}
              placeholder={
                layoutMode === 'mobile'
                  ? 'Search floors, pods, quiet zones...'
                  : 'Search floors, pods (e.g. Pod 3B), or quiet zones...'
              }
              aria-label="Search library floors, pods, or quiet zones"
              className={`w-full pl-10 py-3 rounded-full glass-card hc-card border text-xs text-[#111114] placeholder:text-[#71717A] ${
                filters.searchQuery ? 'pr-32' : 'pr-12'
              }`}
            />
            <div className="absolute right-2 flex items-center gap-1">
              {filters.searchQuery && (
                <>
                  <button
                    type="button"
                    onClick={() => onUpdateFilters({ ...filters, searchQuery: '' })}
                    aria-label="Clear search"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#71717A] hover:text-[#111114] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="submit"
                    className="px-2.5 py-1 rounded-full bg-[#111114] text-white text-[11px] font-bold hover:bg-black cursor-pointer"
                  >
                    Search
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={onOpenFilterSheet}
                aria-label={`Open space filters${activeFilterCount > 0 ? `, ${activeFilterCount} active` : ''}`}
                className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  activeFilterCount > 0
                    ? 'bg-[#111114] text-white'
                    : 'text-[#52525B] hover:bg-[#F4F4F5]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                {activeFilterCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#10B981] text-white text-[10px] font-bold flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </form>

          {/* Quick Filter Chips + Reset All */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
            role="region"
            aria-label="Quick filters"
          >
            {quickChips.map((chip) => {
              const Icon = chip.icon;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={chip.onClick}
                  aria-pressed={chip.isActive}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    chip.isActive
                      ? 'bg-[#111114] text-white border-[#111114]'
                      : 'bg-white/90 text-[#111114] border-[#E7E3F8] hover:border-[#111114]'
                  } hc-card`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{chip.label}</span>
                </button>
              );
            })}
            {hasSearchOrFilter && (
              <button
                type="button"
                onClick={onResetAllFilters}
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#B91C1C] text-white border border-[#B91C1C] hover:bg-[#991B1B] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset all</span>
              </button>
            )}
          </div>
        </div>

        {/* Isolated AJAX-Updating Live Campus Occupancy Card */}
        <div className={layoutMode === 'desktop' ? 'col-span-5' : ''}>
          <LiveOccupancyCard layoutMode={layoutMode} reducedMotion={reducedMotion} />
        </div>
      </div>

      {/* Animated Search & Filter Results Panel */}
      {hasSearchOrFilter && (
        <section
          key={searchAnimNonce}
          ref={resultsRef}
          aria-label="Search and filter results"
          className="animate-slide-in-results glass-card hc-card rounded-3xl border p-4 space-y-3 scroll-mt-20"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-sm font-bold text-[#111114]">
                Matching Study Spots ({matchingSpaces.length})
              </h2>
              {filters.searchQuery.trim() && (
                <p className="text-[11px] text-[#71717A] hc-muted">
                  Results for &ldquo;{filters.searchQuery.trim()}&rdquo;
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onResetAllFilters}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#B91C1C] bg-[#B91C1C] text-xs font-bold text-white hover:bg-[#991B1B] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset all</span>
            </button>
          </div>

          {matchingSpaces.length === 0 ? (
            <div className="rounded-2xl bg-[#F4F4F5]/80 p-5 text-center">
              <p className="text-sm font-bold text-[#111114]">No spaces match your criteria</p>
              <p className="text-xs text-[#71717A] hc-muted mt-1">
                Try clearing your search or relaxing noise and occupancy limits.
              </p>
              <button
                type="button"
                onClick={onResetAllFilters}
                className="mt-3 px-4 py-2 rounded-full bg-[#111114] text-white text-xs font-bold cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className={resultsGridClass}>
              {matchingSpaces.map((space) => (
                <div
                  key={space.id}
                  className="bg-white rounded-2xl border border-[#E4E4E7] hc-card p-3.5 flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#111114] truncate">
                        {space.name}
                      </span>
                      <SpaceStatusBadge status={space.status} />
                    </div>
                    <p className="text-[11px] text-[#71717A] hc-muted mt-1">
                      {space.floorId} • {space.noiseDb} dB • {space.outletsCount} outlets
                      {space.hasWhiteboard ? ' • Whiteboard' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenFloorMap(space.floorId, space.id)}
                      className="flex-1 py-1.5 rounded-full border border-[#E4E4E7] text-[11px] font-bold text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
                    >
                      View on Map
                    </button>
                    {space.status !== 'occupied' && (
                      <button
                        type="button"
                        onClick={() => onBookSpace(space)}
                        className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-full bg-[#111114] text-white text-[11px] font-bold hover:bg-black cursor-pointer"
                      >
                        <span>Book</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Ready Right Now — Strict 1-Col on Mobile, 2-Col Tablet, 3-Col Desktop */}
      <section aria-label="Ready Right Now" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[15px] font-bold text-[#111114]">
            Ready Right Now
          </h2>
          <button
            type="button"
            onClick={() => onUpdateFilters({ ...DEFAULT_FILTERS, spaceType: 'pod' })}
            className="text-xs font-semibold text-[#111114] underline underline-offset-4 hover:opacity-75 cursor-pointer"
          >
            See all pods
          </button>
        </div>

        <div className={readyPodsGridClass}>
          {featuredReadyPods.map((pod) => (
            <div
              key={pod.id}
              className="glass-card hc-card rounded-2xl border p-3.5 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#111114] truncate">
                      {pod.name}
                    </div>
                    <div className="text-[11px] text-[#71717A] hc-muted mt-0.5 truncate">
                      {pod.zoneLabel}
                    </div>
                  </div>
                  <SpaceStatusBadge status={pod.status} labelOverride="Open" />
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-semibold text-[#52525B]">
                  <span className="px-2 py-0.5 rounded-full bg-[#F4F4F5]">
                    {pod.noiseDb} dB
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F4F4F5]">
                    {pod.outletsCount} outlets
                  </span>
                  {pod.hasWhiteboard && (
                    <span className="px-2 py-0.5 rounded-full bg-[#F4F4F5]">
                      Whiteboard
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenFloorMap(pod.floorId, pod.id)}
                  className="px-3.5 py-1.5 rounded-full border border-[#E4E4E7] bg-white text-[11px] font-bold text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
                >
                  Map
                </button>
                <button
                  type="button"
                  onClick={() => onBookSpace(pod)}
                  className="flex-1 py-1.5 rounded-full bg-[#111114] text-white text-[11px] font-bold hover:bg-black cursor-pointer"
                >
                  Quick Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Library Floors — Strict 1-Col on Mobile, 2-Col on Tablet & Desktop */}
      <section aria-label="Library Floors" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[15px] font-bold text-[#111114]">
            Library Floors
          </h2>
          <button
            type="button"
            onClick={() => onOpenFloorMap('F3')}
            className="text-xs font-semibold text-[#111114] underline underline-offset-4 hover:opacity-75 cursor-pointer"
          >
            Open Floor Map
          </button>
        </div>

        <div className={floorsGridClass}>
          {visibleFloors.map((floor) => {
            const Icon = floorIcon(floor.id);
            const barClass = getOccupancyBarColor(floor.status);
            return (
              <button
                key={floor.id}
                type="button"
                onClick={() => onOpenFloorMap(floor.id)}
                className="w-full text-left glass-card hc-card rounded-2xl border p-3.5 hover:border-[#111114] transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#F4F4F5] flex items-center justify-center text-[#111114] shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold text-[#111114] leading-snug">
                        {floor.name}
                      </div>
                      <div className="text-[11px] text-[#71717A] hc-muted mt-0.5">
                        {floor.noiseDb} dB • {floor.outletsFree} outlets • {floor.podsFree}{' '}
                        {floor.podsFree === 1 ? 'pod' : 'pods'} free
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <FloorStatusBadge status={floor.status} />
                  </div>
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between text-[11px] mb-1.5">
                    <span className="font-bold text-[#111114]">
                      {floor.occupancyPct}% occupied
                    </span>
                    <span className="text-[#71717A] hc-muted">
                      {floor.seatsFree} seats free
                    </span>
                  </div>
                  <div className="w-full rounded-full bg-[#F4F4F5] overflow-hidden h-2 pattern-bar">
                    <div
                      className={`h-full rounded-full ${barClass}`}
                      style={{ width: `${floor.occupancyPct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* StudySpot Smart Tip Banner */}
      <section
        aria-label="StudySpot Smart Tip"
        className={`glass-card hc-card rounded-3xl border border-[#DDD6FE] p-4 flex gap-3 ${
          layoutMode === 'mobile'
            ? 'flex-col items-start'
            : 'flex-row items-center justify-between'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#111114] text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#111114]">
              StudySpot Smart Tip
            </div>
            <p className="text-xs text-[#52525B] hc-muted mt-0.5 leading-relaxed">
              Floor 3 drops to <strong>~28% occupied (31 dB)</strong> between{' '}
              <strong>4:00 PM – 6:30 PM</strong>. Lock in Group Pod 3B early before the
              evening rush.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            const pod3b = STUDY_SPACES.find((s) => s.id === 'pod-3b') ?? STUDY_SPACES[0];
            onBookSpace(pod3b);
          }}
          className={`shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#111114] text-white text-xs font-bold hover:bg-black cursor-pointer ${
            layoutMode === 'mobile' ? 'w-full' : ''
          }`}
        >
          <span>Reserve Pod</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </section>

      {/* Campus Library Facilities Strip */}
      <section aria-label="Library Facilities" className={facilitiesGridClass}>
        <div className="glass-card hc-card rounded-2xl border p-3.5 flex items-center gap-2.5">
          <Clock className="w-4 h-4 text-[#111114] shrink-0" aria-hidden="true" />
          <div>
            <div className="text-[11px] text-[#71717A] hc-muted">Library Hours</div>
            <div className="text-xs font-bold text-[#111114]">7 AM – 11 PM</div>
          </div>
        </div>
        <div className="glass-card hc-card rounded-2xl border p-3.5 flex items-center gap-2.5">
          <Wifi className="w-4 h-4 text-[#111114] shrink-0" aria-hidden="true" />
          <div>
            <div className="text-[11px] text-[#71717A] hc-muted">Eduroam Wi-Fi</div>
            <div className="text-xs font-bold text-[#111114]">420 Mbps Live</div>
          </div>
        </div>
        <div className="glass-card hc-card rounded-2xl border p-3.5 flex items-center gap-2.5">
          <Zap className="w-4 h-4 text-[#111114] shrink-0" aria-hidden="true" />
          <div>
            <div className="text-[11px] text-[#71717A] hc-muted">Power Desks</div>
            <div className="text-xs font-bold text-[#111114]">94 Active Free</div>
          </div>
        </div>
        <div className="glass-card hc-card rounded-2xl border p-3.5 flex items-center gap-2.5">
          <VolumeX className="w-4 h-4 text-[#111114] shrink-0" aria-hidden="true" />
          <div>
            <div className="text-[11px] text-[#71717A] hc-muted">Silent Zones</div>
            <div className="text-xs font-bold text-[#111114]">F3 &amp; F4 (&lt;35 dB)</div>
          </div>
        </div>
      </section>

      {/* Proper Home Page Footer */}
      <HomeFooter
        layoutMode={layoutMode}
        onNavigateTab={onNavigateTab}
        onOpenFloorMap={(fid) => onOpenFloorMap(fid)}
        onOpenAccessibility={onOpenAccessibility}
      />
    </div>
  );
};
