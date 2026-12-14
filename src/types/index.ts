export type TabId = 'home' | 'map' | 'insights' | 'bookings';

export type LayoutMode = 'mobile' | 'tablet' | 'desktop';

export type FloorId = 'F1' | 'F2' | 'F3' | 'F4';

export type OccupancyStatus = 'quiet' | 'moderate' | 'busy';

export type SpaceStatus = 'available' | 'filling_fast' | 'occupied';

export type NoiseLevel = 'silent' | 'moderate' | 'collaborative';

export type SpaceCategory = 'pod' | 'solo_desk' | 'carrel' | 'accessible_bay' | 'collab_table';

export interface StudentProfile {
  fullName: string;
  firstName: string;
  admissionNumber: string;
  initials: string;
}

export interface FloorInfo {
  id: FloorId;
  shortLabel: string;
  name: string;
  title: string;
  noiseDb: number;
  outletsFree: number;
  podsFree: number;
  occupancyPct: number;
  seatsFree: number;
  totalSeats: number;
  status: OccupancyStatus;
  noiseLevel: NoiseLevel;
  description: string;
}

export interface MapZoneRect {
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  w: number; // percentage 0..100
  h: number; // percentage 0..100
}

export interface StudySpace {
  id: string;
  name: string;
  shortCode: string;
  floorId: FloorId;
  zoneLabel: string;
  category: SpaceCategory;
  isGroupPod: boolean;
  capacityMin: number;
  capacityMax: number;
  noiseDb: number;
  noiseLevel: NoiseLevel;
  outletsCount: number;
  hasUsbC: boolean;
  hasWhiteboard: boolean;
  isAccessible: boolean;
  occupancyPct: number;
  status: SpaceStatus;
  nextAvailableSlot?: string;
  mapRect: MapZoneRect;
}

export interface FilterState {
  searchQuery: string;
  noiseLevel: NoiseLevel | 'any';
  requirePowerOutlet: boolean;
  requireUsbC: boolean;
  requireWhiteboard: boolean;
  requireAccessible: boolean;
  spaceType: 'any' | 'solo' | 'pod';
  maxOccupancyPct: number;
}

export interface TimeSlotOption {
  id: string;
  label: string;
  endLabel: string;
  status: 'available' | 'booked' | 'conflict';
  conflictReason?: string;
  suggestedSlotId?: string;
  isCurrentBookingSlot?: boolean;
}

export interface BookingRecord {
  id: string;
  spaceId: string;
  spaceName: string;
  floorId: FloorId;
  floorLabel: string;
  dateLabel: string;
  timeRange: string;
  groupSize: number;
  requiresAccessible: boolean;
  status: 'confirmed' | 'completed';
  checkInWindowMins?: number;
  specsSummary: string;
  bookedByName?: string;
  bookedByAdmission?: string;
}

export interface HourlyForecastItem {
  hourLabel: string;
  fullTime: string;
  occupancyPct: number;
  noiseDb: number;
  status: OccupancyStatus;
  isCurrent?: boolean;
  note: string;
}

export interface LiveOccupancySnapshot {
  occupancyPct: number;
  freePct: number;
  seatsFree: number;
  openPods: number;
  outletsFree: number;
  quietFloors: string;
  peakNote: string;
  deltaLabel: string;
  updatedAtMs: number;
}

export interface AccessibilityPrefs {
  textScale: 'normal' | 'large' | 'xl';
  highContrast: boolean;
  patternMode: boolean;
  reducedMotion: boolean;
  voiceAssist: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timeAgo: string;
  unread: boolean;
  targetTab?: TabId;
  targetFloor?: FloorId;
}

export interface ToastState {
  id: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}
