import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
  CalendarPlus,
  Info,
} from 'lucide-react';
import { BookingRecord, FloorId, LayoutMode, StudentProfile } from '../types';

interface BookingsViewProps {
  layoutMode: LayoutMode;
  student: StudentProfile | null;
  activeBooking: BookingRecord | null;
  pastBookings: BookingRecord[];
  onViewOnMap: (floorId: FloorId, spaceId: string) => void;
  onModifyBooking: (booking: BookingRecord) => void;
  onCancelBooking: () => void;
  onBookAgain: (spaceId: string) => void;
  onFindSpace: () => void;
  onOpenAccessibility: () => void;
}

const QrCodeSvg: React.FC<{ bookingId: string }> = ({ bookingId }) => {
  const cells = [
    1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1,
    1,0,0,0,0,0,1,0,0,1,0,1,1,0,0,0,0,0,1,
    1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1,
    1,0,1,1,1,0,1,0,0,0,1,1,1,0,1,1,1,0,1,
    1,0,1,1,1,0,1,0,1,0,0,1,1,0,1,1,1,0,1,
    1,0,0,0,0,0,1,0,1,1,0,0,1,0,0,0,0,0,1,
    1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1,
    0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,
    1,0,1,1,0,1,1,1,0,1,1,0,1,0,1,1,0,1,0,
    0,1,0,1,1,0,0,1,1,0,0,1,0,1,0,0,1,0,1,
    1,1,0,0,1,0,1,0,1,0,1,0,1,1,0,1,1,0,0,
    0,0,0,0,0,0,0,0,1,0,1,1,0,0,1,0,1,1,1,
    1,1,1,1,1,1,1,0,0,1,0,0,1,0,1,1,0,0,1,
    1,0,0,0,0,0,1,0,1,1,1,0,0,1,0,1,0,1,0,
    1,0,1,1,1,0,1,0,1,0,0,1,1,0,1,0,1,1,1,
    1,0,1,1,1,0,1,0,0,1,1,0,0,1,1,0,0,1,0,
    1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1,1,0,1,
    1,0,0,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,
    1,1,1,1,1,1,1,0,1,1,0,1,0,1,1,0,1,1,1,
  ];
  const size = 19;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-24 h-24 mx-auto bg-white p-1.5 rounded-xl border border-[#E4E4E7]"
      role="img"
      aria-label={`QR check-in code for booking ${bookingId}`}
    >
      {cells.map((on, i) => {
        if (!on) return null;
        const x = i % size;
        const y = Math.floor(i / size);
        return <rect key={i} x={x} y={y} width={1} height={1} fill="#111114" />;
      })}
    </svg>
  );
};

export const BookingsView: React.FC<BookingsViewProps> = ({
  layoutMode,
  student,
  activeBooking,
  pastBookings,
  onViewOnMap,
  onModifyBooking,
  onCancelBooking,
  onBookAgain,
  onFindSpace,
  onOpenAccessibility,
}) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'SS-241F': true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const containerClass =
    layoutMode === 'desktop'
      ? 'max-w-6xl mx-auto px-6 py-6 space-y-5'
      : layoutMode === 'tablet'
        ? 'max-w-3xl mx-auto px-5 pt-4 pb-4 space-y-4'
        : 'px-4 pt-3 pb-4 space-y-4';

  return (
    <div className={containerClass}>
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1
          className={`font-display font-extrabold text-[#111114] ${
            layoutMode === 'mobile' ? 'text-xl' : 'text-2xl'
          }`}
        >
          My Bookings
        </h1>
        {layoutMode !== 'desktop' && (
          <button
            type="button"
            onClick={onOpenAccessibility}
            aria-label="Open accessibility and text size settings"
            className="w-8 h-8 rounded-full bg-white border border-[#E4E4E7] hc-card flex items-center justify-center text-xs font-bold text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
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
        {/* Left: Active Confirmed Pass */}
        <div className={layoutMode === 'desktop' ? 'col-span-6' : ''}>
          {activeBooking ? (
            <section
              aria-label="Confirmed booking pass"
              className="glass-card hc-card rounded-3xl border overflow-hidden"
            >
              <div className="bg-[#047857] px-4 py-2.5 flex items-center gap-2 text-xs font-semibold text-white">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Booking Confirmed • Check in within {activeBooking.checkInWindowMins ?? 15}{' '}
                  mins
                </span>
              </div>

              <div className="p-4 md:p-5">
                <div>
                  <h2 className="font-display text-base font-bold text-[#111114]">
                    {activeBooking.spaceName}
                  </h2>
                  <p className="text-xs text-[#71717A] hc-muted mt-0.5">
                    {activeBooking.floorLabel}
                  </p>
                  <p className="text-xs font-medium text-[#111114] mt-1">
                    {activeBooking.dateLabel}, {activeBooking.timeRange} •{' '}
                    {activeBooking.groupSize}{' '}
                    {activeBooking.groupSize === 1 ? 'Student' : 'Students'}
                  </p>
                </div>

                <div className="my-4 text-center">
                  <QrCodeSvg bookingId={activeBooking.id} />
                  <div className="text-[11px] font-semibold text-[#71717A] hc-muted mt-2">
                    Booking ID: <span className="text-[#111114]">{activeBooking.id}</span>
                  </div>
                  {(activeBooking.bookedByName || student?.fullName) && (
                    <div className="text-[11px] text-[#52525B] hc-muted mt-0.5">
                      Booked by:{' '}
                      <strong>{activeBooking.bookedByName ?? student?.fullName}</strong> •{' '}
                      {activeBooking.bookedByAdmission ?? student?.admissionNumber}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => onViewOnMap(activeBooking.floorId, activeBooking.spaceId)}
                    className="py-2 px-2 rounded-full bg-[#111114] text-white text-[11px] font-bold hover:bg-black transition-colors cursor-pointer inline-flex items-center justify-center gap-1 whitespace-nowrap"
                  >
                    <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{layoutMode === 'mobile' ? 'Map' : 'View on Map'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onModifyBooking(activeBooking)}
                    className="py-2 px-2 rounded-full bg-white border border-[#E4E4E7] hc-card text-[#111114] text-[11px] font-bold hover:bg-[#F4F4F5] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Modify Time
                  </button>
                  <button
                    type="button"
                    onClick={onCancelBooking}
                    className="py-2 px-2 rounded-full bg-[#B91C1C] border border-[#B91C1C] text-white text-[11px] font-bold hover:bg-[#991B1B] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </section>
          ) : (
            <section className="glass-card hc-card rounded-3xl border p-6 text-center">
              <p className="text-sm font-bold text-[#111114]">No active booking right now</p>
              <p className="text-xs text-[#71717A] hc-muted mt-1">
                Explore quiet floors or pick a group pod on the floor plan.
              </p>
              <button
                type="button"
                onClick={onFindSpace}
                className="mt-3.5 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#111114] text-white text-xs font-bold hover:bg-black cursor-pointer"
              >
                <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Find a Study Space</span>
              </button>
            </section>
          )}
        </div>

        {/* Right: Past Bookings Accordion + Check-in Guide */}
        <div className={`${layoutMode === 'desktop' ? 'col-span-6' : ''} space-y-4`}>
          <section aria-label="Past Bookings" className="space-y-2.5">
            <h2 className="font-display text-sm font-bold text-[#111114]">Past Bookings</h2>
            <div className="space-y-2">
              {pastBookings.map((pb) => {
                const expanded = !!expandedIds[pb.id];
                return (
                  <div
                    key={pb.id}
                    className="glass-card hc-card rounded-2xl border overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => toggleExpand(pb.id)}
                      className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/80 cursor-pointer"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#111114]">{pb.spaceName}</div>
                        <div className="text-[11px] text-[#71717A] hc-muted mt-0.5">
                          {pb.floorLabel}
                        </div>
                      </div>
                      {expanded ? (
                        <ChevronUp className="w-4 h-4 text-[#71717A]" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#71717A]" aria-hidden="true" />
                      )}
                    </button>

                    {expanded && (
                      <div className="px-4 pb-3.5 pt-2 border-t border-[#E4E4E7]/60 flex items-center justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-medium text-[#52525B] hc-muted">
                            {pb.timeRange}
                          </div>
                          <div className="text-[10px] text-[#71717A] hc-muted mt-0.5">
                            {pb.specsSummary}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onBookAgain(pb.spaceId)}
                          className="shrink-0 px-3 py-1.5 rounded-full bg-[#111114] text-white text-[11px] font-bold hover:bg-black cursor-pointer"
                        >
                          Book Again
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <div className="glass-card hc-card rounded-2xl border p-4 flex items-start gap-2.5 text-xs text-[#52525B] hc-muted">
            <Info className="w-4 h-4 text-[#111114] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong className="text-[#111114] block">Pod Check-In Policy</strong>
              Scan your QR pass at the pod door tablet within 15 minutes of your start time.
              Cancel anytime — accidental cancellations include a 1-tap Undo bar.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
