import React, { useState } from 'react';
import {
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  Minus,
  Plus,
  Calendar,
  Clock,
  Users,
  Accessibility,
  IdCard,
  Info,
} from 'lucide-react';
import { BookingRecord, LayoutMode, StudentProfile, StudySpace } from '../types';
import {
  BOOKING_DATES,
  buildStudentProfile,
  getFloorById,
  getTimeSlotsForDate,
} from '../data/libraryData';
import { SpaceStatusBadge } from './StatusBadge';

interface PodBookingViewProps {
  layoutMode: LayoutMode;
  student: StudentProfile | null;
  activeBooking: BookingRecord | null;
  isModifying?: boolean;
  space: StudySpace;
  initialTimeSlotId?: string;
  onCancel: () => void;
  onCompleteBooking: (booking: BookingRecord, profile: StudentProfile) => void;
}

export const PodBookingView: React.FC<PodBookingViewProps> = ({
  layoutMode,
  student,
  activeBooking,
  isModifying = false,
  space,
  initialTimeSlotId,
  onCancel,
  onCompleteBooking,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedDateId, setSelectedDateId] = useState<string>('dec-13');

  const initialSlots = getTimeSlotsForDate('dec-13', activeBooking, isModifying);
  const defaultAvailableSlot =
    (initialTimeSlotId &&
      initialSlots.find(
        (s) => s.id === initialTimeSlotId && s.status === 'available'
      )?.id) ??
    initialSlots.find((s) => s.status === 'available')?.id ??
    initialSlots[0].id;

  const [selectedSlotId, setSelectedSlotId] = useState<string>(defaultAvailableSlot);
  const [resolvedFromConflict, setResolvedFromConflict] = useState<boolean>(false);
  const [groupSize, setGroupSize] = useState<number>(
    Math.min(Math.max(4, space.capacityMin), space.capacityMax)
  );
  const [needsAccessible, setNeedsAccessible] = useState<boolean>(false);

  // Student admission verification ONLY during booking
  const [fullName, setFullName] = useState<string>(student?.fullName ?? '');
  const [admissionNumber, setAdmissionNumber] = useState<string>(
    student?.admissionNumber ?? ''
  );
  const [studentErrors, setStudentErrors] = useState<{
    name?: string;
    admission?: string;
  }>({});

  const floorInfo = getFloorById(space.floorId);
  const slots = getTimeSlotsForDate(selectedDateId, activeBooking, isModifying);
  const activeSlot = slots.find((s) => s.id === selectedSlotId) ?? slots[0];
  const conflictSlotInDate = slots.find((s) => s.status === 'conflict');
  const suggestedSlot = activeSlot?.suggestedSlotId
    ? slots.find((s) => s.id === activeSlot.suggestedSlotId)
    : undefined;
  const dateObj = BOOKING_DATES.find((d) => d.id === selectedDateId) ?? BOOKING_DATES[0];

  const handleDateChange = (dateId: string) => {
    setSelectedDateId(dateId);
    setResolvedFromConflict(false);
    const nextSlots = getTimeSlotsForDate(dateId, activeBooking, isModifying);
    const firstAvail = nextSlots.find((s) => s.status === 'available') ?? nextSlots[0];
    setSelectedSlotId(firstAvail.id);
  };

  const handleSlotClick = (slotId: string, status: string) => {
    if (status === 'booked') return;
    setSelectedSlotId(slotId);
    if (status !== 'conflict') {
      setResolvedFromConflict(false);
    }
  };

  const handleSwitchSuggestion = (suggestedId: string) => {
    setSelectedSlotId(suggestedId);
    setResolvedFromConflict(true);
  };

  const hasConflict = activeSlot?.status === 'conflict';

  const handleSubmitStep1 = () => {
    if (hasConflict) return;
    const errs: { name?: string; admission?: string } = {};
    if (fullName.trim().length < 2) {
      errs.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[a-zA-Z0-9\-\/]{4,24}$/.test(admissionNumber.trim())) {
      errs.admission = 'Enter a valid admission number (e.g. CIT-223-045/2024).';
    }
    if (errs.name || errs.admission) {
      setStudentErrors(errs);
      return;
    }
    setStudentErrors({});
    setStep(2);
  };

  const handleFinalize = () => {
    const profile = buildStudentProfile(fullName, admissionNumber);
    const newId = `SS-${Math.floor(300 + Math.random() * 699)}${space.shortCode.slice(-1)}`;
    const newBooking: BookingRecord = {
      id: newId,
      spaceId: space.id,
      spaceName: space.name,
      floorId: space.floorId,
      floorLabel: floorInfo.title,
      dateLabel: dateObj.label,
      timeRange: `${activeSlot.label} – ${activeSlot.endLabel}`,
      groupSize,
      requiresAccessible: needsAccessible,
      status: 'confirmed',
      checkInWindowMins: 15,
      specsSummary: `${space.capacityMin}–${space.capacityMax} seats • ${space.noiseDb} dB • ${space.outletsCount} Outlets`,
      bookedByName: profile.fullName,
      bookedByAdmission: profile.admissionNumber,
    };
    onCompleteBooking(newBooking, profile);
  };

  const isWide = layoutMode !== 'mobile';

  return (
    <div
      className={
        isWide ? 'max-w-xl mx-auto px-6 py-6 space-y-4' : 'px-4 pt-3 pb-4 space-y-4'
      }
    >
      {/* Top Bar */}
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => (step === 2 ? setStep(1) : onCancel())}
          aria-label="Go back"
          className="w-8 h-8 rounded-full bg-white border border-[#E4E4E7] hc-card flex items-center justify-center text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="font-display text-base font-bold text-[#111114]">
          {isModifying ? 'Modify Booking Time' : 'Book Group Pod'}
        </h1>
        <div className="w-8" aria-hidden="true" />
      </header>

      {/* 2-Step Progress Indicator */}
      <div
        aria-label="Booking progress"
        className="flex items-center justify-center gap-2 text-[11px]"
      >
        <span
          className={`px-3 py-1 rounded-full font-bold ${
            step === 1
              ? 'bg-[#111114] text-white'
              : 'bg-[#047857] text-white'
          }`}
        >
          1. Time & Details
        </span>
        <span className="text-[#A1A1AA]" aria-hidden="true">
          →
        </span>
        <span
          className={`px-3 py-1 rounded-full font-bold ${
            step === 2
              ? 'bg-[#111114] text-white'
              : 'bg-white text-[#71717A] border border-[#E4E4E7]'
          }`}
        >
          2. Confirm
        </span>
      </div>

      {/* Persistent Pod Summary Card (Recognition over Recall) */}
      <section className="glass-card hc-card rounded-2xl border p-3.5 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-[#111114]">
            {space.name} • {floorInfo.title}
          </h2>
          <p className="text-xs text-[#71717A] hc-muted mt-0.5">
            {space.capacityMin}–{space.capacityMax} seats • {space.outletsCount} Outlets •{' '}
            {space.noiseDb} dB
          </p>
        </div>
        <SpaceStatusBadge status={space.status === 'occupied' ? 'filling_fast' : space.status} />
      </section>

      {step === 1 ? (
        <>
          {/* Select Date */}
          <div>
            <h3 className="text-xs font-bold text-[#111114] mb-2">Select Date</h3>
            <div className="grid grid-cols-3 gap-2">
              {BOOKING_DATES.map((d) => {
                const active = d.id === selectedDateId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleDateChange(d.id)}
                    className={`py-2 px-1.5 rounded-full text-[11px] font-semibold border whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#111114] text-white border-[#111114]'
                        : 'bg-white text-[#52525B] border-[#E4E4E7] hover:border-[#111114]'
                    } hc-card`}
                  >
                    {d.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Select Time Slot */}
          <div>
            <h3 className="text-xs font-bold text-[#111114] mb-2">
              Select Time Slot (90 min)
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {slots.map((slot) => {
                const isSelected = slot.id === selectedSlotId;
                const isBooked = slot.status === 'booked';
                const isConflict = slot.status === 'conflict';

                let cls =
                  'bg-white border-[#E4E4E7] text-[#111114] hover:border-[#111114]';
                if (isBooked) {
                  cls = 'bg-hatched border-[#E4E4E7] text-[#52525B] cursor-not-allowed';
                } else if (isConflict && isSelected) {
                  cls = 'bg-[#B91C1C] border-2 border-[#991B1B] text-white';
                } else if (isConflict) {
                  cls = 'bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B]';
                } else if (isSelected) {
                  cls = 'bg-[#111114] border-2 border-[#111114] text-white';
                }

                const sublabel = isBooked
                  ? 'Booked'
                  : isConflict
                    ? 'Conflict'
                    : slot.isCurrentBookingSlot
                      ? 'Current Slot'
                      : 'Available';

                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={isBooked}
                    aria-pressed={isSelected}
                    onClick={() => handleSlotClick(slot.id, slot.status)}
                    className={`rounded-2xl border py-2.5 px-3 text-center transition-all cursor-pointer ${cls}`}
                  >
                    <div className={`text-xs font-bold ${isBooked ? 'line-through' : ''}`}>
                      {slot.label}
                    </div>
                    <div
                      className={`text-[10px] mt-0.5 ${
                        isSelected
                          ? 'text-white/90 font-semibold'
                          : isConflict
                            ? 'text-[#B91C1C] font-semibold'
                            : 'text-[#71717A]'
                      }`}
                    >
                      {sublabel}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Inline Error Prevention & Recovery */}
            {hasConflict && suggestedSlot && (
              <div
                role="alert"
                className="mt-3 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] p-3.5"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs text-[#7F1D1D] leading-relaxed">
                    <strong>{activeSlot.conflictReason}</strong> Tap{' '}
                    <strong>{suggestedSlot.label}</strong> instead — your details are
                    saved.
                  </div>
                </div>
                <div className="mt-2.5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleSwitchSuggestion(suggestedSlot.id)}
                    className="px-3.5 py-1.5 rounded-full bg-[#B91C1C] border border-[#B91C1C] text-xs font-bold text-white hover:bg-[#991B1B] transition-colors cursor-pointer"
                  >
                    Switch to {suggestedSlot.label}
                  </button>
                </div>
              </div>
            )}

            {/* Helpful note when another slot is flagged as a genuine conflict */}
            {!hasConflict && conflictSlotInDate && activeBooking && (
              <div className="mt-2.5 flex items-center gap-2 rounded-2xl bg-[#F4F4F5] px-3 py-2 text-[11px] text-[#52525B] hc-muted">
                <Info className="w-3.5 h-3.5 shrink-0 text-[#111114]" aria-hidden="true" />
                <span>
                  {conflictSlotInDate.label} is marked as a conflict with your existing{' '}
                  <strong>{activeBooking.spaceName}</strong> booking.
                </span>
              </div>
            )}

            {resolvedFromConflict && !hasConflict && (
              <div
                role="status"
                className="mt-3 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-3 flex items-center gap-2 text-xs text-[#065F46]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Switched to <strong>{activeSlot.label}</strong> — your group of{' '}
                  <strong>{groupSize} students</strong> was preserved.
                </span>
              </div>
            )}
          </div>

          {/* Student Details (Admission Number asked ONLY during booking) */}
          <div className="glass-card hc-card rounded-2xl border p-3.5 space-y-3">
            <div className="flex items-center gap-2">
              <IdCard className="w-4 h-4 text-[#111114]" aria-hidden="true" />
              <div>
                <h3 className="text-xs font-bold text-[#111114]">Student Details</h3>
                <p className="text-[11px] text-[#71717A] hc-muted">
                  Required to verify your pod QR check-in pass
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-fullname"
                className="block text-[11px] font-semibold text-[#111114] mb-1"
              >
                Full Name
              </label>
              <input
                id="booking-fullname"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (studentErrors.name)
                    setStudentErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="e.g. Lewis Ouma"
                aria-invalid={!!studentErrors.name}
                aria-describedby={studentErrors.name ? 'booking-error-name' : undefined}
                className={`w-full px-3 py-2 rounded-xl bg-white border text-xs text-[#111114] placeholder:text-[#A1A1AA] ${
                  studentErrors.name ? 'border-[#DC2626]' : 'border-[#E4E4E7]'
                }`}
              />
              {studentErrors.name && (
                <p
                  id="booking-error-name"
                  role="alert"
                  className="mt-1 text-[11px] font-medium text-[#B91C1C]"
                >
                  {studentErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-admission"
                className="block text-[11px] font-semibold text-[#111114] mb-1"
              >
                Admission Number
              </label>
              <input
                id="booking-admission"
                type="text"
                value={admissionNumber}
                onChange={(e) => {
                  setAdmissionNumber(e.target.value);
                  if (studentErrors.admission)
                    setStudentErrors((prev) => ({ ...prev, admission: undefined }));
                }}
                placeholder="e.g. CIT-223-045/2024"
                aria-invalid={!!studentErrors.admission}
                aria-describedby={
                  studentErrors.admission ? 'booking-error-admission' : undefined
                }
                className={`w-full px-3 py-2 rounded-xl bg-white border text-xs text-[#111114] placeholder:text-[#A1A1AA] uppercase ${
                  studentErrors.admission ? 'border-[#DC2626]' : 'border-[#E4E4E7]'
                }`}
              />
              {studentErrors.admission && (
                <p
                  id="booking-error-admission"
                  role="alert"
                  className="mt-1 text-[11px] font-medium text-[#B91C1C]"
                >
                  {studentErrors.admission}
                </p>
              )}
            </div>
          </div>

          {/* Group Size Stepper */}
          <div className="glass-card hc-card rounded-2xl border p-3.5 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-[#111114]">Group Size</div>
              <div className="text-[11px] text-[#71717A] hc-muted">
                Capacity: {space.capacityMin}–{space.capacityMax} students
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Decrease group size"
                disabled={groupSize <= space.capacityMin}
                onClick={() => setGroupSize((g) => Math.max(space.capacityMin, g - 1))}
                className="w-8 h-8 rounded-full border border-[#E4E4E7] bg-white flex items-center justify-center text-[#111114] disabled:opacity-35 hover:bg-[#F4F4F5] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-bold text-[#111114] min-w-[68px] text-center">
                {groupSize} {groupSize === 1 ? 'student' : 'students'}
              </span>
              <button
                type="button"
                aria-label="Increase group size"
                disabled={groupSize >= space.capacityMax}
                onClick={() => setGroupSize((g) => Math.min(space.capacityMax, g + 1))}
                className="w-8 h-8 rounded-full border border-[#E4E4E7] bg-white flex items-center justify-center text-[#111114] disabled:opacity-35 hover:bg-[#F4F4F5] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Accessibility Clearance Option */}
          <label className="flex items-center gap-3 glass-card hc-card rounded-2xl border p-3.5 cursor-pointer hover:bg-white">
            <input
              type="checkbox"
              checked={needsAccessible}
              onChange={(e) => setNeedsAccessible(e.target.checked)}
              className="w-4 h-4 accent-[#111114] rounded cursor-pointer shrink-0"
            />
            <span className="text-xs font-medium text-[#111114]">
              Need wheelchair-accessible clearance or height-adjustable desk
            </span>
          </label>

          {/* Action Bar */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="py-3 rounded-full bg-[#B91C1C] border border-[#B91C1C] text-xs font-bold text-white hover:bg-[#991B1B] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={hasConflict}
              onClick={handleSubmitStep1}
              className="py-3 rounded-full bg-[#111114] text-white text-xs font-bold hover:bg-black disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Confirm Booking
            </button>
          </div>
        </>
      ) : (
        /* Step 2: Review & Yield Closure */
        <div className="space-y-4">
          <div className="glass-card hc-card rounded-3xl border p-4 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#111114]">
              Review Reservation Summary
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-[#F4F4F5]">
                <span className="flex items-center gap-2 text-[#71717A] hc-muted">
                  <IdCard className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Student</span>
                </span>
                <span className="font-bold text-[#111114]">
                  {fullName.trim()} ({admissionNumber.trim().toUpperCase()})
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[#F4F4F5]">
                <span className="flex items-center gap-2 text-[#71717A] hc-muted">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Date</span>
                </span>
                <span className="font-bold text-[#111114]">{dateObj.label}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[#F4F4F5]">
                <span className="flex items-center gap-2 text-[#71717A] hc-muted">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Time Slot</span>
                </span>
                <span className="font-bold text-[#111114]">
                  {activeSlot.label} – {activeSlot.endLabel}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[#F4F4F5]">
                <span className="flex items-center gap-2 text-[#71717A] hc-muted">
                  <Users className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Group Size</span>
                </span>
                <span className="font-bold text-[#111114]">
                  {groupSize} {groupSize === 1 ? 'Student' : 'Students'}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="flex items-center gap-2 text-[#71717A] hc-muted">
                  <Accessibility className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Accessibility</span>
                </span>
                <span className="font-bold text-[#111114]">
                  {needsAccessible ? 'Clearance Requested' : 'Standard'}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-[#F4F4F5] p-3 text-[11px] text-[#52525B] hc-muted">
              Free cancellation or modification anytime. Check in with your QR pass within 15 minutes of start time.
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="py-3 rounded-full bg-white border border-[#E4E4E7] hc-card text-xs font-bold text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
            >
              Back to Edit
            </button>
            <button
              type="button"
              onClick={handleFinalize}
              className="py-3 rounded-full bg-[#111114] text-white text-xs font-bold hover:bg-black cursor-pointer"
            >
              Complete Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
