import React from 'react';
import { BookOpen, ShieldCheck, Mail } from 'lucide-react';
import { FloorId, LayoutMode, TabId } from '../types';

interface HomeFooterProps {
  layoutMode: LayoutMode;
  onNavigateTab: (tab: TabId) => void;
  onOpenFloorMap: (floorId: FloorId) => void;
  onOpenAccessibility: () => void;
}

export const HomeFooter: React.FC<HomeFooterProps> = ({
  layoutMode,
  onNavigateTab,
  onOpenFloorMap,
  onOpenAccessibility,
}) => {
  const gridClass =
    layoutMode === 'desktop'
      ? 'grid grid-cols-12 gap-5'
      : layoutMode === 'tablet'
        ? 'grid grid-cols-2 gap-5'
        : 'grid grid-cols-1 gap-4';

  return (
    <footer
      aria-label="StudySpot Footer"
      className={`glass-card hc-card rounded-3xl border mt-2 ${
        layoutMode === 'mobile' ? 'p-4' : 'p-6'
      }`}
    >
      <div className={gridClass}>
        {/* Brand & Mission */}
        <div className={`${layoutMode === 'desktop' ? 'col-span-5' : layoutMode === 'tablet' ? 'col-span-2' : ''} space-y-2`}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#111114] text-white flex items-center justify-center">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <span className="font-display text-sm font-extrabold text-[#111114]">
              StudySpot
            </span>
          </div>
          <p className="text-xs text-[#52525B] hc-muted leading-relaxed">
            Real-time university library study-space finder built for fast quiet-zone
            discovery, accessible navigation, and effortless group pod booking.
          </p>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-2.5 py-1 text-[11px] font-medium text-[#52525B] hc-muted">
            <ShieldCheck className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
            <span>Anonymous sensors • WCAG 2.2 friendly</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className={`${layoutMode === 'desktop' ? 'col-span-3' : ''} space-y-2`}>
          <h3 className="text-xs font-bold text-[#111114]">Quick Links</h3>
          <ul className="space-y-1.5 text-xs text-[#52525B] hc-muted">
            <li>
              <button
                type="button"
                onClick={() => onOpenFloorMap('F3')}
                className="hover:text-[#111114] hover:underline cursor-pointer"
              >
                Floor 3 Floor Plan
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateTab('insights')}
                className="hover:text-[#111114] hover:underline cursor-pointer"
              >
                Crowd Insights & Forecast
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateTab('bookings')}
                className="hover:text-[#111114] hover:underline cursor-pointer"
              >
                My Bookings & QR Pass
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenAccessibility}
                className="hover:text-[#111114] hover:underline cursor-pointer"
              >
                Display & Accessibility (Aa)
              </button>
            </li>
          </ul>
        </div>

        {/* Campus Library Support */}
        <div className={`${layoutMode === 'desktop' ? 'col-span-4' : ''} space-y-2`}>
          <h3 className="text-xs font-bold text-[#111114]">Main Library Help Desk</h3>
          <p className="text-xs text-[#52525B] hc-muted leading-relaxed">
            Ground Floor Commons Desk • Open Daily 7:00 AM – 11:00 PM
          </p>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111114] break-all">
            <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>library-support@university.ac.ke</span>
          </div>
        </div>
      </div>

      <div
        className={`mt-4 pt-3.5 border-t border-[#E4E4E7]/80 flex gap-1.5 text-[11px] text-[#71717A] hc-muted ${
          layoutMode === 'mobile'
            ? 'flex-col items-start'
            : 'flex-row items-center justify-between'
        }`}
      >
        <span>© 2026 StudySpot • University Library Services</span>
        <span>CSE 2312 Human–Computer Interaction Prototype</span>
      </div>
    </footer>
  );
};
