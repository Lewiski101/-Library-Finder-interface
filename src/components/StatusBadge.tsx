import React from 'react';
import { Check, Volume2, AlertCircle, Clock, Lock } from 'lucide-react';
import { OccupancyStatus, SpaceStatus } from '../types';

interface FloorBadgeProps {
  status: OccupancyStatus;
}

export const FloorStatusBadge: React.FC<FloorBadgeProps> = ({ status }) => {
  if (status === 'quiet') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#047857] border border-[#047857] px-2.5 py-0.5 text-[11px] font-bold text-white">
        <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
        <span>Quiet</span>
      </span>
    );
  }
  if (status === 'moderate') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#B45309] border border-[#B45309] px-2.5 py-0.5 text-[11px] font-bold text-white">
        <Volume2 className="w-3 h-3 stroke-[2.25]" aria-hidden="true" />
        <span>Moderate</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#B91C1C] border border-[#B91C1C] px-2.5 py-0.5 text-[11px] font-bold text-white">
      <AlertCircle className="w-3 h-3 stroke-[2.25]" aria-hidden="true" />
      <span>Busy</span>
    </span>
  );
};

interface SpaceBadgeProps {
  status: SpaceStatus;
  labelOverride?: string;
}

export const SpaceStatusBadge: React.FC<SpaceBadgeProps> = ({ status, labelOverride }) => {
  if (status === 'available') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#047857] border border-[#047857] px-2.5 py-0.5 text-[11px] font-bold text-white shrink-0">
        <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
        <span>{labelOverride ?? 'Available'}</span>
      </span>
    );
  }
  if (status === 'filling_fast') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#B45309] border border-[#B45309] px-2.5 py-0.5 text-[11px] font-bold text-white shrink-0">
        <Clock className="w-3 h-3 stroke-[2.25]" aria-hidden="true" />
        <span>{labelOverride ?? 'Filling Fast'}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#3F3F46] border border-[#3F3F46] px-2.5 py-0.5 text-[11px] font-bold text-white shrink-0">
      <Lock className="w-3 h-3 stroke-[2.25]" aria-hidden="true" />
      <span>{labelOverride ?? 'Occupied'}</span>
    </span>
  );
};

export function getOccupancyBarColor(status: OccupancyStatus): string {
  switch (status) {
    case 'quiet':
      return 'bg-[#047857] pattern-quiet';
    case 'moderate':
      return 'bg-[#B45309] pattern-moderate';
    case 'busy':
      return 'bg-[#B91C1C] pattern-busy';
  }
}
