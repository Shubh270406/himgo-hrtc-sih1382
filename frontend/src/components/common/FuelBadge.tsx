import React from 'react';
import { FuelType } from '../../types';
import { Zap, Leaf, Fuel } from 'lucide-react';

interface FuelBadgeProps {
  fuelType: FuelType;
}

export const FuelBadge: React.FC<FuelBadgeProps> = ({ fuelType }) => {
  if (fuelType === 'Electric') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
        <Zap className="w-3.5 h-3.5 text-emerald-600" />
        ⚡ Electric
      </span>
    );
  }
  if (fuelType === 'CNG') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
        <Leaf className="w-3.5 h-3.5 text-teal-600" />
        🌱 Clean CNG
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
      <Fuel className="w-3.5 h-3.5 text-amber-600" />
      ⛽ Diesel
    </span>
  );
};
