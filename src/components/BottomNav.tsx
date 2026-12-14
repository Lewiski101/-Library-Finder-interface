import React from 'react';
import { Home, Map, BarChart2, CalendarCheck } from 'lucide-react';
import { LayoutMode, TabId } from '../types';

interface BottomNavProps {
  layoutMode: LayoutMode;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  hasActiveBooking: boolean;
}

const NAV_ITEMS: { id: TabId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'map', label: 'Map', icon: Map },
  { id: 'insights', label: 'Insights', icon: BarChart2 },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  layoutMode,
  activeTab,
  onSelectTab,
  hasActiveBooking,
}) => {
  return (
    <div className="sticky bottom-0 z-30 shrink-0 px-3 pb-2.5 pt-1.5 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto rounded-[26px] bg-white/95 backdrop-blur-md border border-[#E7E3F8] hc-card px-2 py-1.5 shadow-[0_10px_28px_rgba(17,17,20,0.12)] ${
          layoutMode === 'tablet' ? 'max-w-md' : 'w-full'
        }`}
      >
        <ul className="grid grid-cols-4 gap-1">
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
                  className={`relative w-full flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#111114] font-semibold'
                      : 'text-[#71717A] hover:text-[#111114] font-medium hc-muted'
                  }`}
                >
                  <span
                    className={`relative flex items-center justify-center w-9 h-6 rounded-full transition-colors ${
                      isActive ? 'bg-[#111114] text-white' : ''
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    {item.id === 'bookings' && hasActiveBooking && (
                      <span
                        aria-label="Active booking"
                        className={`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full ${
                          isActive
                            ? 'bg-[#10B981] ring-2 ring-[#111114]'
                            : 'bg-[#10B981] ring-2 ring-white'
                        }`}
                      />
                    )}
                  </span>
                  <span className="text-[11px] leading-tight">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};
