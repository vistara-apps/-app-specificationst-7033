import React from 'react';
import { CryptoTrend } from '../types';
import CryptoCard from './CryptoCard';

interface TrendsListProps {
  trends: CryptoTrend[];
  onTrendClick: (trend: CryptoTrend) => void;
  emptyMessage?: string;
}

export default function TrendsList({ trends, onTrendClick, emptyMessage = "No trends found" }: TrendsListProps) {
  if (trends.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto mb-4 bg-white/5 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-3-8a8 8 0 018 8M3 12a8 8 0 018-8" />
          </svg>
        </div>
        <p className="text-gray-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {trends.map((trend) => (
        <CryptoCard
          key={trend.id}
          trend={trend}
          onClick={onTrendClick}
        />
      ))}
    </div>
  );
}