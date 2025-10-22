import React, { useState } from 'react';
import { CryptoTrend, FilterOptions } from './types';
import { useTrends } from './hooks/useTrends';
import Header from './components/Header';
import FilterTabs from './components/FilterTabs';
import TrendsList from './components/TrendsList';
import DetailModal from './components/DetailModal';

function App() {
  const { data, isLoading, refreshData, getFilteredTrends } = useTrends();
  const [selectedTrend, setSelectedTrend] = useState<CryptoTrend | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    category: 'all',
    timeframe: '24h',
    sentiment: 'all'
  });

  const filteredTrends = getFilteredTrends(filters, searchTerm);

  const handleTrendClick = (trend: CryptoTrend) => {
    setSelectedTrend(trend);
  };

  const handleCloseModal = () => {
    setSelectedTrend(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Header
          onRefresh={refreshData}
          isRefreshing={isLoading}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <FilterTabs
          filters={filters}
          onFilterChange={setFilters}
        />

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">
              {filters.category === 'all' ? 'All Trends' : 
               filters.category === 'trending' ? 'Trending Now' :
               filters.category === 'gainers' ? 'Top Gainers' :
               filters.category === 'losers' ? 'Top Losers' :
               'Most Mentioned'}
              <span className="text-sm text-gray-400 ml-2">
                ({filteredTrends.length} results)
              </span>
            </h2>
            <div className="text-xs text-gray-400">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
          
          <TrendsList
            trends={filteredTrends}
            onTrendClick={handleTrendClick}
            emptyMessage={searchTerm ? `No results for "${searchTerm}"` : "No trends available"}
          />
        </div>

        <DetailModal
          trend={selectedTrend}
          onClose={handleCloseModal}
        />

        {/* Live indicator */}
        <div className="fixed bottom-4 right-4 flex items-center gap-2 glass-card px-3 py-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-300">Live</span>
        </div>
      </div>
    </div>
  );
}

export default App;