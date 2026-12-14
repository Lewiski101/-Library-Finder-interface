import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityPrefs,
  BookingRecord,
  FilterState,
  FloorId,
  NotificationItem,
  StudentProfile,
  StudySpace,
  TabId,
  ToastState,
} from './types';
import {
  DEFAULT_FILTERS,
  INITIAL_ACTIVE_BOOKING,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAST_BOOKINGS,
  STUDENT_STORAGE_KEY,
  STUDY_SPACES,
  getFloorById,
} from './data/libraryData';
import { PresentationWrapper } from './components/PresentationWrapper';
import { TopNav } from './components/TopNav';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { FloorMapView } from './components/FloorMapView';
import { PodBookingView } from './components/PodBookingView';
import { BookingsView } from './components/BookingsView';
import { InsightsView } from './components/InsightsView';
import { FilterSheet } from './components/FilterSheet';
import { AccessibilityDrawer } from './components/AccessibilityDrawer';
import { NotificationsDrawer } from './components/NotificationsDrawer';

function readStoredStudent(): StudentProfile | null {
  try {
    const raw = window.localStorage.getItem(STUDENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudentProfile;
    if (parsed?.fullName && parsed?.admissionNumber) return parsed;
  } catch {
    // ignore storage errors
  }
  return null;
}

export function App() {
  const [student, setStudent] = useState<StudentProfile | null>(() => readStoredStudent());
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedFloor, setSelectedFloor] = useState<FloorId>('F3');
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>('pod-3b');

  // Booking flow overlay state (Screen 4)
  const [bookingTargetSpace, setBookingTargetSpace] = useState<StudySpace | null>(null);
  const [bookingInitialSlot, setBookingInitialSlot] = useState<string | undefined>(undefined);
  const [isModifyingBooking, setIsModifyingBooking] = useState<boolean>(false);

  // Bookings state (Screen 5)
  const [activeBooking, setActiveBooking] = useState<BookingRecord | null>(
    INITIAL_ACTIVE_BOOKING
  );
  const [pastBookings] = useState<BookingRecord[]>(INITIAL_PAST_BOOKINGS);

  // Drawers & Modals
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [isA11yOpen, setIsA11yOpen] = useState<boolean>(false);
  const [isNotifOpen, setIsNotifOpen] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );

  // Accessibility Preferences
  const [a11yPrefs, setA11yPrefs] = useState<AccessibilityPrefs>({
    textScale: 'normal',
    highContrast: false,
    patternMode: false,
    reducedMotion: false,
    voiceAssist: false,
  });

  // Screen-Reader Live Region Announcement
  const [srAnnouncement, setSrAnnouncement] = useState<string>('');

  // Undo / Feedback Toast
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (next: ToastState) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(next);
    setSrAnnouncement(next.message);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 7500);
  };

  // Assistive Voice Read-Aloud (Web Speech API, safely guarded)
  const buildScreenSpeechSummary = useCallback((): string => {
    if (bookingTargetSpace) {
      return `Booking ${bookingTargetSpace.name} on ${getFloorById(bookingTargetSpace.floorId).title}. Choose date, available time slot, and enter your full name and admission number.`;
    }
    if (activeTab === 'home') {
      return `StudySpot Home. Main Library live occupancy is around 42 percent occupied with quiet study available on Floors 3 and 4.`;
    }
    if (activeTab === 'map') {
      const floor = getFloorById(selectedFloor);
      return `Floor Plan Map for ${floor.title}. ${floor.seatsFree} seats free and ${floor.podsFree} group pods free.`;
    }
    if (activeTab === 'insights') {
      return `Library Insights. Best quiet window today is 4 PM to 6:30 PM on Floor 3 at approximately 28 percent occupancy.`;
    }
    if (activeBooking) {
      return `My Bookings. Confirmed reservation for ${activeBooking.spaceName}, ${activeBooking.dateLabel}, ${activeBooking.timeRange}. Booking ID ${activeBooking.id}.`;
    }
    return `My Bookings. You currently have no active booking.`;
  }, [activeBooking, activeTab, bookingTargetSpace, selectedFloor]);

  const speakText = useCallback((text: string) => {
    setSrAnnouncement(text);
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1;
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      // ignore if speech synthesis is blocked in headless environment
    }
  }, []);

  const handleSpeakNow = useCallback(() => {
    const summary = buildScreenSpeechSummary();
    speakText(summary);
    showToast({
      id: `tts-${Date.now()}`,
      message: 'Reading screen summary aloud',
    });
  }, [buildScreenSpeechSummary, speakText]);

  // Speak automatically on tab changes when Voice Read-Aloud is enabled
  useEffect(() => {
    const summary = buildScreenSpeechSummary();
    setSrAnnouncement(summary);
    if (a11yPrefs.voiceAssist) {
      speakText(summary);
    }
  }, [activeTab, bookingTargetSpace, a11yPrefs.voiceAssist, buildScreenSpeechSummary, speakText]);

  // Shneiderman #2: Enable Users to Use Keyboard Shortcuts (Alt+1..4, "/" focuses search)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        const searchEl = document.getElementById('home-search-input');
        if (searchEl) {
          e.preventDefault();
          searchEl.focus();
        }
        return;
      }
      if (!e.altKey) return;
      if (e.key === '1') setActiveTab('home');
      if (e.key === '2') setActiveTab('map');
      if (e.key === '3') setActiveTab('insights');
      if (e.key === '4') setActiveTab('bookings');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleResetAllFilters = () => {
    setFilters(DEFAULT_FILTERS);
    showToast({
      id: `reset-${Date.now()}`,
      message: 'Search & filters reset',
    });
  };

  const openFloorMap = (floorId?: FloorId, spaceId?: string) => {
    if (floorId) {
      setSelectedFloor(floorId);
      if (spaceId) {
        setSelectedSpaceId(spaceId);
      } else {
        const firstOnFloor =
          STUDY_SPACES.find((s) => s.floorId === floorId && s.isGroupPod) ??
          STUDY_SPACES.find((s) => s.floorId === floorId);
        if (firstOnFloor) setSelectedSpaceId(firstOnFloor.id);
      }
    }
    setBookingTargetSpace(null);
    setIsModifyingBooking(false);
    setActiveTab('map');
  };

  const startBookingSpace = (
    space: StudySpace,
    initialSlotId?: string,
    modifying = false
  ) => {
    setIsModifyingBooking(modifying);
    setBookingTargetSpace(space);
    setBookingInitialSlot(initialSlotId);
  };

  const handleCompleteBooking = (
    newBooking: BookingRecord,
    profile: StudentProfile
  ) => {
    const previousBooking = activeBooking;
    try {
      window.localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
    setStudent(profile);
    setActiveBooking(newBooking);
    setBookingTargetSpace(null);
    setIsModifyingBooking(false);
    setActiveTab('bookings');
    showToast({
      id: `toast-${Date.now()}`,
      message: isModifyingBooking ? 'Booking time updated' : 'Booking confirmed',
      actionLabel: 'Undo',
      onAction: () => {
        setActiveBooking(previousBooking);
        setToast(null);
      },
    });
  };

  const handleCancelActiveBooking = () => {
    if (!activeBooking) return;
    const removed = activeBooking;
    setActiveBooking(null);
    showToast({
      id: `cancel-${Date.now()}`,
      message: `${removed.spaceName} cancelled`,
      actionLabel: 'Undo',
      onAction: () => {
        setActiveBooking(removed);
        setToast(null);
      },
    });
  };

  const handleModifyBooking = (booking: BookingRecord) => {
    const space =
      STUDY_SPACES.find((s) => s.id === booking.spaceId) ?? STUDY_SPACES[0];
    startBookingSpace(space, '14:00', true);
  };

  const handleBookAgain = (spaceId: string) => {
    const space = STUDY_SPACES.find((s) => s.id === spaceId) ?? STUDY_SPACES[0];
    startBookingSpace(space, undefined, false);
  };

  const handleReserveQuietWindow = () => {
    const pod3b = STUDY_SPACES.find((s) => s.id === 'pod-3b') ?? STUDY_SPACES[0];
    startBookingSpace(pod3b, '17:00', false);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  const rootClasses = [
    'studyspot-root ambient-purple-bg flex flex-col flex-1 min-h-0 h-full relative text-[var(--text-primary)]',
    `text-scale-${a11yPrefs.textScale}`,
    a11yPrefs.highContrast ? 'high-contrast' : '',
    a11yPrefs.patternMode ? 'pattern-mode' : '',
    a11yPrefs.reducedMotion ? 'reduced-motion' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <PresentationWrapper>
      {(layoutMode) => (
        <div className={rootClasses}>
          {/* Screen-reader polite announcer */}
          <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
            {srAnnouncement}
          </div>

          {/* WCAG 2.2 Operable: Skip to Main Content */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-1.5 focus:rounded-full focus:bg-[#111114] focus:text-white focus:text-xs focus:font-bold"
          >
            Skip to main content
          </a>

          {/* Desktop Top Navigation Bar */}
          {layoutMode === 'desktop' && !bookingTargetSpace && (
            <TopNav
              activeTab={activeTab}
              onSelectTab={(tab) => {
                setBookingTargetSpace(null);
                setIsModifyingBooking(false);
                setActiveTab(tab);
              }}
              hasActiveBooking={!!activeBooking}
              student={student}
              unreadNotifications={unreadCount}
              onOpenAccessibility={() => setIsA11yOpen(true)}
              onOpenNotifications={() => setIsNotifOpen(true)}
            />
          )}

          {/* Main Scrollable Viewport */}
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 min-h-0 overflow-y-auto no-scrollbar focus:outline-none"
          >
            {bookingTargetSpace ? (
              <PodBookingView
                layoutMode={layoutMode}
                student={student}
                activeBooking={activeBooking}
                isModifying={isModifyingBooking}
                space={bookingTargetSpace}
                initialTimeSlotId={bookingInitialSlot}
                onCancel={() => {
                  setBookingTargetSpace(null);
                  setIsModifyingBooking(false);
                }}
                onCompleteBooking={handleCompleteBooking}
              />
            ) : activeTab === 'home' ? (
              <HomeView
                layoutMode={layoutMode}
                student={student}
                reducedMotion={a11yPrefs.reducedMotion}
                filters={filters}
                onUpdateFilters={setFilters}
                onResetAllFilters={handleResetAllFilters}
                onOpenFilterSheet={() => setIsFilterOpen(true)}
                onOpenFloorMap={openFloorMap}
                onBookSpace={(space) => startBookingSpace(space)}
                onNavigateTab={(tab) => setActiveTab(tab)}
                onOpenAccessibility={() => setIsA11yOpen(true)}
                onOpenNotifications={() => setIsNotifOpen(true)}
                unreadNotifications={unreadCount}
              />
            ) : activeTab === 'map' ? (
              <FloorMapView
                layoutMode={layoutMode}
                selectedFloor={selectedFloor}
                onSelectFloor={setSelectedFloor}
                selectedSpaceId={selectedSpaceId}
                onSelectSpace={setSelectedSpaceId}
                onBookSpace={(space) => startBookingSpace(space)}
                onOpenAccessibility={() => setIsA11yOpen(true)}
              />
            ) : activeTab === 'insights' ? (
              <InsightsView
                layoutMode={layoutMode}
                prefs={a11yPrefs}
                onChangePrefs={setA11yPrefs}
                onReserveQuietWindow={handleReserveQuietWindow}
                onSelectFloor={(f) => openFloorMap(f)}
                onOpenAccessibility={() => setIsA11yOpen(true)}
              />
            ) : (
              <BookingsView
                layoutMode={layoutMode}
                student={student}
                activeBooking={activeBooking}
                pastBookings={pastBookings}
                onViewOnMap={(floorId, spaceId) => openFloorMap(floorId, spaceId)}
                onModifyBooking={handleModifyBooking}
                onCancelBooking={handleCancelActiveBooking}
                onBookAgain={handleBookAgain}
                onFindSpace={() => setActiveTab('home')}
                onOpenAccessibility={() => setIsA11yOpen(true)}
              />
            )}
          </main>

          {/* Dark Undo Snackbar */}
          {toast && !bookingTargetSpace && (
            <div
              role="status"
              aria-live="polite"
              className={`fixed md:absolute z-40 rounded-2xl bg-[#111114] text-white px-4 py-3 shadow-xl flex items-center justify-between gap-3 ${
                layoutMode === 'desktop'
                  ? 'bottom-6 right-6 w-80'
                  : 'bottom-[88px] left-4 right-4 max-w-md mx-auto'
              }`}
            >
              <span className="text-xs font-medium">{toast.message}</span>
              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={toast.onAction}
                  className="text-xs font-bold text-white underline underline-offset-4 hover:opacity-80 cursor-pointer shrink-0"
                >
                  {toast.actionLabel}
                </button>
              )}
            </div>
          )}

          {/* Floating Rounded Bottom Navigation on Mobile & Tablet */}
          {layoutMode !== 'desktop' && !bookingTargetSpace && (
            <BottomNav
              layoutMode={layoutMode}
              activeTab={activeTab}
              onSelectTab={(tab) => {
                setBookingTargetSpace(null);
                setIsModifyingBooking(false);
                setActiveTab(tab);
              }}
              hasActiveBooking={!!activeBooking}
            />
          )}

          {/* Overlays & Drawers */}
          <FilterSheet
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            filters={filters}
            onUpdateFilters={setFilters}
            onResetAll={handleResetAllFilters}
          />

          <AccessibilityDrawer
            isOpen={isA11yOpen}
            onClose={() => setIsA11yOpen(false)}
            prefs={a11yPrefs}
            onChangePrefs={setA11yPrefs}
            onSpeakNow={handleSpeakNow}
          />

          <NotificationsDrawer
            isOpen={isNotifOpen}
            onClose={() => setIsNotifOpen(false)}
            notifications={notifications}
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
            }
            onNavigateFromNotification={(tab, floor) => {
              if (floor) setSelectedFloor(floor);
              if (tab) setActiveTab(tab);
            }}
          />
        </div>
      )}
    </PresentationWrapper>
  );
}

export default App;
