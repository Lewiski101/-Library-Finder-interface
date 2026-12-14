import React, { useEffect } from 'react';
import { X, Bell, ArrowUpRight } from 'lucide-react';
import { FloorId, NotificationItem, TabId } from '../types';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onNavigateFromNotification: (tab?: TabId, floor?: FloorId) => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onNavigateFromNotification,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed md:absolute inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[1px] sm:p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="notif-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md max-h-[85%] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl border-t sm:border border-[#E4E4E7] hc-card p-5 pb-6 shadow-2xl"
      >
        <div className="w-10 h-1 bg-[#D4D4D8] rounded-full mx-auto mb-4" aria-hidden="true" />
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#111114]" aria-hidden="true" />
            <h2 id="notif-drawer-title" className="text-base font-bold text-[#111114]">
              Campus Alerts
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-xs font-semibold text-[#52525B] hover:text-[#111114] cursor-pointer"
            >
              Mark all read
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close alerts"
              className="w-8 h-8 rounded-full border border-[#E4E4E7] flex items-center justify-center text-[#52525B] hover:bg-[#F4F4F5] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-2.5 max-h-80 overflow-y-auto">
          {notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                onNavigateFromNotification(n.targetTab, n.targetFloor);
                onClose();
              }}
              className={`w-full text-left p-3 rounded-2xl border transition-colors cursor-pointer ${
                n.unread
                  ? 'bg-[#FAFAFA] border-[#111114]/25'
                  : 'bg-white border-[#E4E4E7]'
              } hc-card hover:bg-[#F4F4F5]`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {n.unread && (
                    <span className="w-2 h-2 rounded-full bg-[#111114] shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-xs font-bold text-[#111114]">{n.title}</span>
                </div>
                <span className="text-[11px] text-[#71717A] shrink-0">{n.timeAgo}</span>
              </div>
              <p className="text-xs text-[#52525B] hc-muted mt-1 leading-relaxed">{n.detail}</p>
              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#111114] mt-1.5">
                <span>Open</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
