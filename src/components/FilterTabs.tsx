import React from 'react';
import { FilterOptions } from '../types';

interface FilterTabsProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

export default function FilterTabs({ filters, onFilterChange }: FilterTabsProps) {
  const categories = [
    { id: 'all', label: 'All Trends' },
    { id: 'trending', label: 'Trending' },
    { id: 'gainers', label: 'Top Gainers' },
    { id: 'losers', label: 'Top Losers' },
    { id: 'mentioned', label: 'Most Mentioned' }
  ] as const;

  const timeframes = [
    { id: '1h', label: '1H' },
    { id: '24h', label: '24H' },
    { id: '7d', label: '7D' },
    { id: '30d', label: '30D' }
  ] as const;

  return (
    <div className="mb-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onFilterChange({ ...filters, category: category.id })}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                filters.category === category.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
        
        <div className="flex flex-wrap gap-2">
          {timeframes.map((timeframe) => (
            <button
              key={timeframe.id}
              onClick={() => onFilterChange({ ...filters, timeframe: timeframe.id })}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                filters.timeframe === timeframe.id
                  ? 'bg-purple-500 text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {timeframe.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}