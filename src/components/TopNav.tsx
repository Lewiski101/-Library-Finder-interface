import React, { useState } from 'react';
import {
  BookOpen,
  Home,
  Map,
  BarChart2,
  CalendarCheck,
  Bell,
  User,
} from 'lucide-react';
import { StudentProfile, TabId } from '../types';

interface TopNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  hasActiveBooking: boolean;
  student: StudentProfile | null;
  unreadNotifications: number;
  onOpenAccessibility: () => void;
  onOpenNotifications: () => void;
}

const NAV_ITEMS: { id: TabId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'map', label: 'Map', icon: Map },
  { id: 'insights', label: 'Insights', icon: BarChart2 },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onSelectTab,
  hasActiveBooking,
  student,
  unreadNotifications,
  onOpenAccessibility,
  onOpenNotifications,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-[#E7E3F8] hc-card px-6 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-[#111114] text-white flex items-center justify-center shadow-xs">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="text-left">
            <span className="font-display text-base font-extrabold tracking-tight text-[#111114] block leading-none">
              StudySpot
            </span>
            <span className="text-[10px] font-medium text-[#71717A] hc-muted">
              Main Library
            </span>
          </div>
        </button>

        {/* Center Primary Navigation */}
        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-1 bg-[#F4F4F5] p-1 rounded-full border border-[#E4E4E7]">
            {NAV_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    title={`${item.label} (Alt+${idx + 1})`}
                    className={`relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#111114] text-white shadow-xs'
                        : 'text-[#52525B] hover:text-[#111114] hc-muted'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.id === 'bookings' && hasActiveBooking && (
                      <span
                        aria-label="Active booking"
                        className="w-2 h-2 rounded-full bg-[#10B981]"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Utilities + Student Chip */}
        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={onOpenAccessibility}
            aria-label="Open accessibility and text size settings"
            className="w-8 h-8 rounded-full bg-white border border-[#E4E4E7] hc-card flex items-center justify-center text-xs font-bold text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
          >
            Aa
          </button>
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={`Notifications${unreadNotifications > 0 ? `, ${unreadNotifications} unread` : ''}`}
            className="relative w-8 h-8 rounded-full bg-white border border-[#E4E4E7] hc-card flex items-center justify-center text-[#111114] hover:bg-[#F4F4F5] cursor-pointer"
          >
            <Bell className="w-4 h-4" aria-hidden="true" />
            {unreadNotifications > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#111114] ring-2 ring-white" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setProfileOpen((o) => !o)}
            aria-expanded={profileOpen}
            className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white border border-[#E4E4E7] hc-card hover:bg-[#F4F4F5] cursor-pointer"
          >
            <span className="w-6 h-6 rounded-full bg-[#111114] text-white text-[10px] font-bold flex items-center justify-center">
              {student ? student.initials : <User className="w-3.5 h-3.5" aria-hidden="true" />}
            </span>
            <span className="text-xs font-bold text-[#111114]">
              {student ? student.firstName : 'Student'}
            </span>
          </button>

          {profileOpen && (
            <div
              role="dialog"
              aria-label="Student profile"
              className="absolute right-0 top-11 w-64 bg-white rounded-2xl border border-[#E4E4E7] hc-card p-3.5 shadow-xl z-50"
            >
              {student ? (
                <>
                  <div className="text-xs font-bold text-[#111114]">{student.fullName}</div>
                  <div className="text-[11px] text-[#71717A] hc-muted mt-0.5">
                    Adm No:{' '}
                    <span className="font-semibold text-[#111114]">
                      {student.admissionNumber}
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-xs text-[#52525B] hc-muted leading-relaxed">
                  No sign-in required to browse. Your name &amp; admission number are asked only
                  when booking a pod.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
