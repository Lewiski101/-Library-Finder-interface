import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw, Pause, Play } from 'lucide-react';
import { LayoutMode, LiveOccupancySnapshot } from '../types';
import {
  INITIAL_LIVE_SNAPSHOT,
  fetchLiveOccupancySnapshot,
} from '../data/libraryData';

interface LiveOccupancyCardProps {
  layoutMode: LayoutMode;
  reducedMotion?: boolean;
}

export const LiveOccupancyCard: React.FC<LiveOccupancyCardProps> = memo(
  ({ layoutMode, reducedMotion = false }) => {
    const [snapshot, setSnapshot] = useState<LiveOccupancySnapshot>(INITIAL_LIVE_SNAPSHOT);
    const [isSyncing, setIsSyncing] = useState<boolean>(false);
    const [autoPolling, setAutoPolling] = useState<boolean>(true);
    const [secondsAgo, setSecondsAgo] = useState<number>(0);
    const tickRef = useRef<number>(0);

    const effectiveAutoPolling = autoPolling && !reducedMotion;

  const runAjaxUpdate = useCallback(async () => {
    setIsSyncing(true);
    tickRef.current += 1;
    try {
      const next = await fetchLiveOccupancySnapshot(tickRef.current);
      setSnapshot(next);
      setSecondsAgo(0);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // AJAX partial polling isolated strictly to this widget (paused automatically if Reduced Motion is enabled)
  useEffect(() => {
    if (!effectiveAutoPolling) return;
    const pollTimer = window.setInterval(() => {
      void runAjaxUpdate();
    }, 7000);
    return () => window.clearInterval(pollTimer);
  }, [effectiveAutoPolling, runAjaxUpdate]);

  useEffect(() => {
    const secTimer = window.setInterval(() => {
      setSecondsAgo(Math.floor((Date.now() - snapshot.updatedAtMs) / 1000));
    }, 1000);
    return () => window.clearInterval(secTimer);
  }, [snapshot.updatedAtMs]);

  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const freeFraction = snapshot.freePct / 100;
  const dashOffset = circumference * (1 - freeFraction);

  const timeLabel = secondsAgo < 2 ? 'just now' : `${secondsAgo}s ago`;

  return (
    <section
      aria-label="Live Campus Occupancy"
      aria-live="polite"
      className={`glass-card hc-card rounded-3xl border transition-opacity ${
        layoutMode === 'mobile' ? 'p-4' : 'p-5'
      }`}
    >
      {/* Top AJAX Status & Controls */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="inline-flex items-center gap-1.5 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              effectiveAutoPolling ? 'bg-[#10B981] animate-pulse' : 'bg-[#A1A1AA]'
            }`}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-[#52525B] hc-muted truncate">
            Live Campus Occupancy
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {layoutMode !== 'mobile' && (
            <span className="px-2 py-0.5 rounded-full bg-[#F4F4F5] text-[10px] font-semibold text-[#52525B] hc-muted">
              {isSyncing ? 'Syncing…' : snapshot.deltaLabel}
            </span>
          )}
          <button
            type="button"
            onClick={() => void runAjaxUpdate()}
            disabled={isSyncing}
            aria-label="Sync live occupancy now"
            title="Sync occupancy via AJAX"
            className="w-7 h-7 rounded-full border border-[#E4E4E7] bg-white flex items-center justify-center text-[#111114] hover:bg-[#F4F4F5] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => setAutoPolling((p) => !p)}
            aria-pressed={!effectiveAutoPolling}
            aria-label={
              effectiveAutoPolling
                ? 'Pause live occupancy updates'
                : 'Resume live occupancy updates'
            }
            className="inline-flex items-center gap-1 px-2 py-1 rounded-full border border-[#E4E4E7] bg-white text-[10px] font-bold text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
          >
            {effectiveAutoPolling ? (
              <>
                <Pause className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Live</span>
              </>
            ) : (
              <>
                <Play className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Paused</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Occupancy Metric + Donut Ring */}
      <div
        className={`flex items-center justify-between gap-3 transition-opacity duration-200 ${
          isSyncing ? 'opacity-60' : 'opacity-100'
        }`}
      >
        <div className="min-w-0">
          <div
            className={`font-display font-extrabold tracking-tight text-[#111114] ${
              layoutMode === 'mobile' ? 'text-[22px]' : 'text-[26px]'
            }`}
          >
            {snapshot.occupancyPct}% Occupied
          </div>
          <p className="text-xs font-semibold text-[#52525B] hc-muted">
            {snapshot.seatsFree} seats free
          </p>
          <p className="mt-1 text-[11px] text-[#71717A] hc-muted">
            {snapshot.peakNote} • Updated {timeLabel}
          </p>
        </div>

        <div
          className="relative w-[68px] h-[68px] shrink-0 flex items-center justify-center"
          role="img"
          aria-label={`${snapshot.freePct}% of campus library seats are currently free`}
        >
          <svg className="w-full h-full -rotate-90" viewBox="0 0 68 68" aria-hidden="true">
            <circle
              cx="34"
              cy="34"
              r={radius}
              fill="none"
              stroke="#E4E4E7"
              strokeWidth="6.5"
            />
            <circle
              cx="34"
              cy="34"
              r={radius}
              fill="none"
              stroke="#111114"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
            <span className="text-xs font-extrabold text-[#111114]">
              {snapshot.freePct}%
            </span>
            <span className="text-[10px] font-medium text-[#52525B] mt-0.5">Free</span>
          </div>
        </div>
      </div>

      {/* 3-Column Metrics */}
      <div className="mt-3.5 pt-3 border-t border-[#E4E4E7]/70 grid grid-cols-3 gap-2">
        <div>
          <div className="text-[11px] text-[#71717A] hc-muted">Quiet Floors</div>
          <div className="text-xs font-bold text-[#111114] mt-0.5">
            {snapshot.quietFloors}
          </div>
        </div>
        <div>
          <div className="text-[11px] text-[#71717A] hc-muted">Open Pods</div>
          <div className="text-xs font-bold text-[#111114] mt-0.5">
            {snapshot.openPods} free
          </div>
        </div>
        <div>
          <div className="text-[11px] text-[#71717A] hc-muted">Outlets Free</div>
          <div className="text-xs font-bold text-[#111114] mt-0.5">
            {snapshot.outletsFree}
          </div>
        </div>
      </div>
    </section>
  );
});

LiveOccupancyCard.displayName = 'LiveOccupancyCard';
