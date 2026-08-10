import React from 'react';
import { EmissionStandard } from '../../types';
import { ShieldCheck } from 'lucide-react';

interface EmissionBadgeProps {
  emissionStandard: EmissionStandard;
}

export const EmissionBadge: React.FC<EmissionBadgeProps> = ({ emissionStandard }) => {
  let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

  if (emissionStandard === 'Zero-Emission EV') {
    badgeStyle = 'bg-emerald-50 text-emerald-700 border-emerald-200 font-bold';
  } else if (emissionStandard === 'BS-VI') {
    badgeStyle = 'bg-blue-50 text-blue-700 border-blue-200';
  } else if (emissionStandard === 'BS-IV') {
    badgeStyle = 'bg-gray-100 text-gray-700 border-gray-200';
  }

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeStyle}`}>
      <ShieldCheck className="w-3.5 h-3.5" />
      {emissionStandard}
    </span>
  );
};
