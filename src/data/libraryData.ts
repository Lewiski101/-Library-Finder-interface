import {
  BookingRecord,
  FilterState,
  FloorId,
  FloorInfo,
  HourlyForecastItem,
  LiveOccupancySnapshot,
  NotificationItem,
  StudentProfile,
  StudySpace,
  TimeSlotOption,
} from '../types';

export const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  noiseLevel: 'any',
  requirePowerOutlet: false,
  requireUsbC: false,
  requireWhiteboard: false,
  requireAccessible: false,
  spaceType: 'any',
  maxOccupancyPct: 100,
};

export const FLOORS: FloorInfo[] = [
  {
    id: 'F3',
    shortLabel: 'F3',
    name: 'Floor 3 • Silent Study',
    title: 'Floor 3 • Silent Study',
    noiseDb: 32,
    outletsFree: 46,
    podsFree: 3,
    occupancyPct: 34,
    seatsFree: 52,
    totalSeats: 79,
    status: 'quiet',
    noiseLevel: 'silent',
    description: 'Deep individual focus, silent carrels, and glass-enclosed study pods.',
  },
  {
    id: 'F2',
    shortLabel: 'F2',
    name: 'Floor 2 • Collaborative Zone',
    title: 'Floor 2 • Collaborative Zone',
    noiseDb: 54,
    outletsFree: 28,
    podsFree: 2,
    occupancyPct: 66,
    seatsFree: 24,
    totalSeats: 71,
    status: 'moderate',
    noiseLevel: 'moderate',
    description: 'Group project tables, shared whiteboards, and moderate discussion areas.',
  },
  {
    id: 'F1',
    shortLabel: 'F1',
    name: 'Floor 1 • Media & Commons',
    title: 'Floor 1 • Media & Commons',
    noiseDb: 62,
    outletsFree: 12,
    podsFree: 1,
    occupancyPct: 84,
    seatsFree: 14,
    totalSeats: 88,
    status: 'busy',
    noiseLevel: 'collaborative',
    description: 'High-energy commons, media stations, coffee bar seating, and quick stops.',
  },
  {
    id: 'F4',
    shortLabel: 'F4',
    name: 'Floor 4 • Research & Carrels',
    title: 'Floor 4 • Research & Carrels',
    noiseDb: 29,
    outletsFree: 38,
    podsFree: 2,
    occupancyPct: 26,
    seatsFree: 60,
    totalSeats: 81,
    status: 'quiet',
    noiseLevel: 'silent',
    description: 'Ultra-quiet graduate & research carrels with natural daylight and fast USB-C.',
  },
];

export const STUDY_SPACES: StudySpace[] = [
  // Floor 3 — Silent Study (matches Google Stitch floor plan)
  {
    id: 'pod-3a',
    name: 'Group Pod 3A',
    shortCode: 'Pod 3A',
    floorId: 'F3',
    zoneLabel: 'Floor 3 North',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 2,
    capacityMax: 6,
    noiseDb: 31,
    noiseLevel: 'silent',
    outletsCount: 6,
    hasUsbC: true,
    hasWhiteboard: true,
    isAccessible: false,
    occupancyPct: 0,
    status: 'available',
    mapRect: { x: 64, y: 19, w: 32, h: 14.5 },
  },
  {
    id: 'pod-3b',
    name: 'Group Pod 3B',
    shortCode: 'Pod 3B',
    floorId: 'F3',
    zoneLabel: 'Floor 3 North',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 2,
    capacityMax: 6,
    noiseDb: 30,
    noiseLevel: 'silent',
    outletsCount: 6,
    hasUsbC: true,
    hasWhiteboard: true,
    isAccessible: true,
    occupancyPct: 0,
    status: 'available',
    mapRect: { x: 64, y: 35.5, w: 32, h: 14.5 },
  },
  {
    id: 'pod-3c',
    name: 'Group Pod 3C',
    shortCode: 'Pod 3C',
    floorId: 'F3',
    zoneLabel: 'Floor 3 East',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 2,
    capacityMax: 4,
    noiseDb: 34,
    noiseLevel: 'silent',
    outletsCount: 4,
    hasUsbC: false,
    hasWhiteboard: true,
    isAccessible: false,
    occupancyPct: 72,
    status: 'filling_fast',
    mapRect: { x: 64, y: 52, w: 32, h: 14.5 },
  },
  {
    id: 'pod-3d',
    name: 'Group Pod 3D',
    shortCode: 'Pod 3D',
    floorId: 'F3',
    zoneLabel: 'Floor 3 South',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 4,
    capacityMax: 6,
    noiseDb: 33,
    noiseLevel: 'silent',
    outletsCount: 6,
    hasUsbC: true,
    hasWhiteboard: true,
    isAccessible: true,
    occupancyPct: 100,
    status: 'occupied',
    nextAvailableSlot: '5:00 PM',
    mapRect: { x: 64, y: 68.5, w: 32, h: 14.5 },
  },
  {
    id: 'f3-window-carrels',
    name: 'Window Carrels W1–W4',
    shortCode: 'W1–W4',
    floorId: 'F3',
    zoneLabel: 'Floor 3 West Window',
    category: 'carrel',
    isGroupPod: false,
    capacityMin: 1,
    capacityMax: 1,
    noiseDb: 29,
    noiseLevel: 'silent',
    outletsCount: 16,
    hasUsbC: true,
    hasWhiteboard: false,
    isAccessible: false,
    occupancyPct: 28,
    status: 'available',
    mapRect: { x: 4, y: 5, w: 92, h: 11 },
  },
  {
    id: 'f3-north-desks',
    name: 'North Quiet Desks',
    shortCode: 'D1–D8',
    floorId: 'F3',
    zoneLabel: 'Floor 3 Center',
    category: 'solo_desk',
    isGroupPod: false,
    capacityMin: 1,
    capacityMax: 1,
    noiseDb: 32,
    noiseLevel: 'silent',
    outletsCount: 16,
    hasUsbC: false,
    hasWhiteboard: false,
    isAccessible: false,
    occupancyPct: 38,
    status: 'available',
    mapRect: { x: 4, y: 24, w: 54, h: 28 },
  },
  {
    id: 'f3-accessible-bay',
    name: 'Accessible Study Bay 3A',
    shortCode: 'Accessible Bay',
    floorId: 'F3',
    zoneLabel: 'Floor 3 West',
    category: 'accessible_bay',
    isGroupPod: false,
    capacityMin: 1,
    capacityMax: 2,
    noiseDb: 30,
    noiseLevel: 'silent',
    outletsCount: 4,
    hasUsbC: true,
    hasWhiteboard: false,
    isAccessible: true,
    occupancyPct: 20,
    status: 'available',
    mapRect: { x: 4, y: 56, w: 54, h: 18 },
  },

  // Floor 2 — Collaborative Zone
  {
    id: 'pod-2a',
    name: 'Group Pod 2A',
    shortCode: 'Pod 2A',
    floorId: 'F2',
    zoneLabel: 'Floor 2 North',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 2,
    capacityMax: 6,
    noiseDb: 50,
    noiseLevel: 'moderate',
    outletsCount: 6,
    hasUsbC: true,
    hasWhiteboard: true,
    isAccessible: true,
    occupancyPct: 0,
    status: 'available',
    mapRect: { x: 64, y: 12, w: 32, h: 21 },
  },
  {
    id: 'pod-2b',
    name: 'Group Pod 2B',
    shortCode: 'Pod 2B',
    floorId: 'F2',
    zoneLabel: 'Floor 2 East',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 3,
    capacityMax: 6,
    noiseDb: 55,
    noiseLevel: 'moderate',
    outletsCount: 6,
    hasUsbC: false,
    hasWhiteboard: true,
    isAccessible: false,
    occupancyPct: 75,
    status: 'filling_fast',
    mapRect: { x: 64, y: 36, w: 32, h: 21 },
  },
  {
    id: 'pod-2c',
    name: 'Group Pod 2C',
    shortCode: 'Pod 2C',
    floorId: 'F2',
    zoneLabel: 'Floor 2 South',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 2,
    capacityMax: 5,
    noiseDb: 54,
    noiseLevel: 'moderate',
    outletsCount: 4,
    hasUsbC: false,
    hasWhiteboard: true,
    isAccessible: false,
    occupancyPct: 100,
    status: 'occupied',
    nextAvailableSlot: '3:30 PM',
    mapRect: { x: 64, y: 60, w: 32, h: 21 },
  },
  {
    id: 'f2-collab-tables',
    name: 'Collaborative Tables T1–T4',
    shortCode: 'T1–T4',
    floorId: 'F2',
    zoneLabel: 'Floor 2 Center',
    category: 'collab_table',
    isGroupPod: false,
    capacityMin: 2,
    capacityMax: 4,
    noiseDb: 56,
    noiseLevel: 'moderate',
    outletsCount: 12,
    hasUsbC: true,
    hasWhiteboard: true,
    isAccessible: false,
    occupancyPct: 68,
    status: 'filling_fast',
    mapRect: { x: 4, y: 24, w: 54, h: 32 },
  },
  {
    id: 'f2-accessible-desk',
    name: 'Accessible Worktable 2A',
    shortCode: 'Accessible 2A',
    floorId: 'F2',
    zoneLabel: 'Floor 2 West',
    category: 'accessible_bay',
    isGroupPod: false,
    capacityMin: 1,
    capacityMax: 2,
    noiseDb: 52,
    noiseLevel: 'moderate',
    outletsCount: 4,
    hasUsbC: true,
    hasWhiteboard: false,
    isAccessible: true,
    occupancyPct: 40,
    status: 'available',
    mapRect: { x: 4, y: 60, w: 54, h: 16 },
  },

  // Floor 1 — Media & Commons
  {
    id: 'pod-1a',
    name: 'Media Pod 1A',
    shortCode: 'Pod 1A',
    floorId: 'F1',
    zoneLabel: 'Floor 1 East',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 2,
    capacityMax: 6,
    noiseDb: 59,
    noiseLevel: 'collaborative',
    outletsCount: 6,
    hasUsbC: true,
    hasWhiteboard: true,
    isAccessible: true,
    occupancyPct: 45,
    status: 'available',
    mapRect: { x: 64, y: 22, w: 32, h: 26 },
  },
  {
    id: 'pod-1b',
    name: 'Media Pod 1B',
    shortCode: 'Pod 1B',
    floorId: 'F1',
    zoneLabel: 'Floor 1 South',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 4,
    capacityMax: 6,
    noiseDb: 63,
    noiseLevel: 'collaborative',
    outletsCount: 4,
    hasUsbC: false,
    hasWhiteboard: true,
    isAccessible: false,
    occupancyPct: 100,
    status: 'occupied',
    nextAvailableSlot: '5:00 PM',
    mapRect: { x: 64, y: 52, w: 32, h: 28 },
  },
  {
    id: 'f1-commons-lounge',
    name: 'Commons Lounge & Café Seating',
    shortCode: 'Commons',
    floorId: 'F1',
    zoneLabel: 'Floor 1 Main Atrium',
    category: 'collab_table',
    isGroupPod: false,
    capacityMin: 1,
    capacityMax: 4,
    noiseDb: 64,
    noiseLevel: 'collaborative',
    outletsCount: 8,
    hasUsbC: false,
    hasWhiteboard: false,
    isAccessible: true,
    occupancyPct: 88,
    status: 'filling_fast',
    mapRect: { x: 4, y: 22, w: 54, h: 48 },
  },

  // Floor 4 — Research & Carrels
  {
    id: 'pod-4a',
    name: 'Research Pod 4A',
    shortCode: 'Pod 4A',
    floorId: 'F4',
    zoneLabel: 'Floor 4 North',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 2,
    capacityMax: 4,
    noiseDb: 28,
    noiseLevel: 'silent',
    outletsCount: 6,
    hasUsbC: true,
    hasWhiteboard: true,
    isAccessible: true,
    occupancyPct: 0,
    status: 'available',
    mapRect: { x: 64, y: 20, w: 32, h: 24 },
  },
  {
    id: 'pod-4b',
    name: 'Research Pod 4B',
    shortCode: 'Pod 4B',
    floorId: 'F4',
    zoneLabel: 'Floor 4 South',
    category: 'pod',
    isGroupPod: true,
    capacityMin: 2,
    capacityMax: 6,
    noiseDb: 29,
    noiseLevel: 'silent',
    outletsCount: 6,
    hasUsbC: true,
    hasWhiteboard: true,
    isAccessible: false,
    occupancyPct: 0,
    status: 'available',
    mapRect: { x: 64, y: 50, w: 32, h: 26 },
  },
  {
    id: 'f4-silent-carrels',
    name: 'Solo Carrel 3F & Research Row',
    shortCode: 'C1–C8',
    floorId: 'F4',
    zoneLabel: 'Floor 4 Reading Wing',
    category: 'carrel',
    isGroupPod: false,
    capacityMin: 1,
    capacityMax: 1,
    noiseDb: 27,
    noiseLevel: 'silent',
    outletsCount: 26,
    hasUsbC: true,
    hasWhiteboard: false,
    isAccessible: true,
    occupancyPct: 24,
    status: 'available',
    mapRect: { x: 4, y: 20, w: 54, h: 52 },
  },
];

export const BOOKING_DATES = [
  { id: 'dec-13', label: 'Today, Dec 13', shortLabel: 'Today, Dec 13' },
  { id: 'dec-14', label: 'Mon, Dec 14', shortLabel: 'Mon, Dec 14' },
  { id: 'dec-15', label: 'Tue, Dec 15', shortLabel: 'Tue, Dec 15' },
];

export function getTimeSlotsForDate(
  dateId: string,
  activeBooking?: BookingRecord | null,
  isModifying?: boolean
): TimeSlotOption[] {
  const dateLabel =
    BOOKING_DATES.find((d) => d.id === dateId)?.label ?? BOOKING_DATES[0].label;

  const baseSlots: TimeSlotOption[] =
    dateId === 'dec-13'
      ? [
          { id: '12:30', label: '12:30 PM', endLabel: '2:00 PM', status: 'booked' },
          { id: '14:00', label: '2:00 PM', endLabel: '3:30 PM', status: 'available' },
          { id: '15:30', label: '3:30 PM', endLabel: '5:00 PM', status: 'available' },
          { id: '17:00', label: '5:00 PM', endLabel: '6:30 PM', status: 'available' },
        ]
      : [
          { id: '10:00', label: '10:00 AM', endLabel: '11:30 AM', status: 'available' },
          { id: '12:30', label: '12:30 PM', endLabel: '2:00 PM', status: 'available' },
          { id: '15:30', label: '3:30 PM', endLabel: '5:00 PM', status: 'available' },
          { id: '17:00', label: '5:00 PM', endLabel: '6:30 PM', status: 'booked' },
        ];

  if (!activeBooking || activeBooking.dateLabel !== dateLabel) {
    return baseSlots;
  }

  const activeStart = activeBooking.timeRange.split('–')[0]?.trim();
  const firstAvailableOther = baseSlots.find(
    (s) => s.status === 'available' && s.label !== activeStart
  );

  return baseSlots.map((slot) => {
    if (slot.label !== activeStart) return slot;
    if (isModifying) {
      return {
        ...slot,
        status: 'available',
        isCurrentBookingSlot: true,
      };
    }
    return {
      ...slot,
      status: 'conflict',
      conflictReason: `${slot.label} overlaps with your confirmed ${activeBooking.spaceName} booking (${activeBooking.floorId}).`,
      suggestedSlotId: firstAvailableOther?.id,
    };
  });
}

export const INITIAL_ACTIVE_BOOKING: BookingRecord = {
  id: 'SS-304B',
  spaceId: 'pod-3b',
  spaceName: 'Group Pod 3B',
  floorId: 'F3',
  floorLabel: 'Floor 3 • Silent Study',
  dateLabel: 'Today, Dec 13',
  timeRange: '3:30 PM – 5:00 PM',
  groupSize: 4,
  requiresAccessible: false,
  status: 'confirmed',
  checkInWindowMins: 15,
  specsSummary: '4–6 seats • 30 dB • 6 Outlets • Whiteboard',
};

export const INITIAL_PAST_BOOKINGS: BookingRecord[] = [
  {
    id: 'SS-289A',
    spaceId: 'pod-2a',
    spaceName: 'Pod 2A • Dec 10',
    floorId: 'F2',
    floorLabel: 'Floor 2 • Completed',
    dateLabel: 'Dec 10',
    timeRange: '2:00 PM – 3:30 PM • Group Pod',
    groupSize: 4,
    requiresAccessible: false,
    status: 'completed',
    specsSummary: '2–6 seats • 50 dB • Whiteboard',
  },
  {
    id: 'SS-241F',
    spaceId: 'f4-silent-carrels',
    spaceName: 'Solo Carrel 3F • Dec 8',
    floorId: 'F4',
    floorLabel: 'Floor 4 • Completed',
    dateLabel: 'Dec 8',
    timeRange: '10:00 AM – 12:00 PM • Power Desk',
    groupSize: 1,
    requiresAccessible: false,
    status: 'completed',
    specsSummary: 'Solo Carrel • 27 dB • USB-C Power',
  },
];

export const HOURLY_FORECAST: HourlyForecastItem[] = [
  {
    hourLabel: '8A',
    fullTime: '8:00 AM',
    occupancyPct: 18,
    noiseDb: 28,
    status: 'quiet',
    note: 'Early morning quiet window — nearly all carrels & pods open.',
  },
  {
    hourLabel: '10A',
    fullTime: '10:00 AM',
    occupancyPct: 36,
    noiseDb: 33,
    status: 'quiet',
    note: 'Calm mid-morning study flow; Floor 3 & 4 stay silent.',
  },
  {
    hourLabel: '12P',
    fullTime: '12:00 PM',
    occupancyPct: 68,
    noiseDb: 48,
    status: 'busy',
    note: 'Pre-afternoon class rush; Floor 1 & 2 fill quickly.',
  },
  {
    hourLabel: '2P',
    fullTime: '2:00 PM',
    occupancyPct: 42,
    noiseDb: 36,
    status: 'quiet',
    isCurrent: true,
    note: 'Current live campus occupancy: 148 seats free across 4 floors.',
  },
  {
    hourLabel: '4P',
    fullTime: '4:00 PM',
    occupancyPct: 28,
    noiseDb: 31,
    status: 'quiet',
    note: 'Best quiet window today — Floor 3 drops to ~28% occupied.',
  },
  {
    hourLabel: '6P',
    fullTime: '6:00 PM',
    occupancyPct: 31,
    noiseDb: 32,
    status: 'quiet',
    note: 'Evening deep-focus stretch; 6 group pods typically open.',
  },
  {
    hourLabel: '8P',
    fullTime: '8:00 PM',
    occupancyPct: 74,
    noiseDb: 49,
    status: 'busy',
    note: 'Late study peak before assignment deadlines.',
  },
  {
    hourLabel: '10P',
    fullTime: '10:00 PM',
    occupancyPct: 46,
    noiseDb: 34,
    status: 'moderate',
    note: 'Winding down — steady quiet availability on Floors 3 & 4.',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Check-in opens at 3:15 PM',
    detail: 'Group Pod 3B (ID: SS-304B) requires QR check-in within 15 mins of start.',
    timeAgo: '5m ago',
    unread: true,
    targetTab: 'bookings',
  },
  {
    id: 'n2',
    title: 'Floor 3 Quiet Window Predicted',
    detail: 'Occupancy drops to ~28% between 4:00 PM – 6:30 PM today.',
    timeAgo: '18m ago',
    unread: true,
    targetTab: 'insights',
  },
  {
    id: 'n3',
    title: 'Pod 3A Just Opened',
    detail: '6 outlets + whiteboard available now on Floor 3 North.',
    timeAgo: '32m ago',
    unread: false,
    targetTab: 'map',
    targetFloor: 'F3',
  },
];

export function matchesFilters(space: StudySpace, filters: FilterState): boolean {
  const q = filters.searchQuery.trim().toLowerCase();
  if (q) {
    const floor = FLOORS.find((f) => f.id === space.floorId);
    const haystack = [
      space.name,
      space.shortCode,
      space.zoneLabel,
      space.floorId,
      floor?.name ?? '',
      space.noiseLevel,
      space.hasWhiteboard ? 'whiteboard' : '',
      space.isAccessible ? 'accessible wheelchair' : '',
      space.outletsCount > 0 ? 'power outlets' : '',
    ]
      .join(' ')
      .toLowerCase();
    if (!haystack.includes(q)) return false;
  }

  if (filters.noiseLevel !== 'any' && space.noiseLevel !== filters.noiseLevel) {
    return false;
  }
  if (filters.requirePowerOutlet && space.outletsCount === 0) {
    return false;
  }
  if (filters.requireUsbC && !space.hasUsbC) {
    return false;
  }
  if (filters.requireWhiteboard && !space.hasWhiteboard) {
    return false;
  }
  if (filters.requireAccessible && !space.isAccessible) {
    return false;
  }
  if (filters.spaceType === 'pod' && !space.isGroupPod) {
    return false;
  }
  if (filters.spaceType === 'solo' && space.isGroupPod) {
    return false;
  }
  if (space.occupancyPct > filters.maxOccupancyPct) {
    return false;
  }
  return true;
}

export function countActiveFilterConstraints(filters: FilterState): number {
  let count = 0;
  if (filters.noiseLevel !== 'any') count++;
  if (filters.requirePowerOutlet) count++;
  if (filters.requireUsbC) count++;
  if (filters.requireWhiteboard) count++;
  if (filters.requireAccessible) count++;
  if (filters.spaceType !== 'any') count++;
  if (filters.maxOccupancyPct < 100) count++;
  return count;
}

export function floorMatchesFilters(floor: FloorInfo, filters: FilterState): boolean {
  const q = filters.searchQuery.trim().toLowerCase();
  if (q) {
    const floorText = `${floor.id} ${floor.name} ${floor.description} ${floor.noiseLevel}`.toLowerCase();
    const anySpaceOnFloor = STUDY_SPACES.some(
      (s) => s.floorId === floor.id && matchesFilters(s, filters)
    );
    if (!floorText.includes(q) && !anySpaceOnFloor) return false;
  }
  if (filters.noiseLevel !== 'any' && floor.noiseLevel !== filters.noiseLevel) {
    return false;
  }
  if (floor.occupancyPct > filters.maxOccupancyPct) {
    return false;
  }
  if (
    filters.requirePowerOutlet ||
    filters.requireUsbC ||
    filters.requireWhiteboard ||
    filters.requireAccessible ||
    filters.spaceType !== 'any'
  ) {
    return STUDY_SPACES.some((s) => s.floorId === floor.id && matchesFilters(s, filters));
  }
  return true;
}

export function getFloorById(id: FloorId): FloorInfo {
  return FLOORS.find((f) => f.id === id) ?? FLOORS[0];
}

export const STUDENT_STORAGE_KEY = 'studyspot_student_profile';

export function buildStudentProfile(fullNameRaw: string, admissionRaw: string): StudentProfile {
  const fullName = fullNameRaw.trim().replace(/\s+/g, ' ');
  const admissionNumber = admissionRaw.trim().toUpperCase();
  const parts = fullName.split(' ').filter(Boolean);
  const firstName = parts[0] ?? 'Student';
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : fullName.slice(0, 2).toUpperCase();
  return {
    fullName,
    firstName,
    admissionNumber,
    initials: initials || 'ST',
  };
}

export const DEMO_STUDENT_PROFILE: StudentProfile = buildStudentProfile(
  'Maya Lin',
  'CIT-223-045/2024'
);

const LIVE_OCCUPANCY_SAMPLES: Omit<LiveOccupancySnapshot, 'updatedAtMs'>[] = [
  {
    occupancyPct: 42,
    freePct: 58,
    seatsFree: 148,
    openPods: 6,
    outletsFree: 94,
    quietFloors: 'F3, F4',
    peakNote: 'Peak expected around 2:00 PM',
    deltaLabel: 'Steady',
  },
  {
    occupancyPct: 41,
    freePct: 59,
    seatsFree: 151,
    openPods: 7,
    outletsFree: 96,
    quietFloors: 'F3, F4',
    peakNote: 'Peak expected around 2:00 PM',
    deltaLabel: '+3 seats freed',
  },
  {
    occupancyPct: 43,
    freePct: 57,
    seatsFree: 145,
    openPods: 6,
    outletsFree: 92,
    quietFloors: 'F3, F4',
    peakNote: 'Floor 3 remains quiet (32 dB)',
    deltaLabel: '3 seats taken',
  },
  {
    occupancyPct: 40,
    freePct: 60,
    seatsFree: 154,
    openPods: 7,
    outletsFree: 98,
    quietFloors: 'F3, F4',
    peakNote: 'Quiet window starting early',
    deltaLabel: '+6 seats freed',
  },
];

export const INITIAL_LIVE_SNAPSHOT: LiveOccupancySnapshot = {
  ...LIVE_OCCUPANCY_SAMPLES[0],
  updatedAtMs: Date.now(),
};

export async function fetchLiveOccupancySnapshot(
  tickIndex: number
): Promise<LiveOccupancySnapshot> {
  await new Promise((resolve) => setTimeout(resolve, 320));
  const sample = LIVE_OCCUPANCY_SAMPLES[tickIndex % LIVE_OCCUPANCY_SAMPLES.length];
  return {
    ...sample,
    updatedAtMs: Date.now(),
  };
}
