import { useState, useEffect, useCallback } from 'react';
import { TrendData, FilterOptions } from '../types';
import { generateMockData, updateMockData } from '../utils/mockData';

export function useTrends() {
  const [data, setData] = useState<TrendData>(generateMockData());
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const refreshData = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setData(current => updateMockData(current));
      setLastUpdate(new Date());
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(current => updateMockData(current));
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getFilteredTrends = useCallback((filters: FilterOptions, searchTerm: string = '') => {
    let trends = data.trending;

    switch (filters.category) {
      case 'gainers':
        trends = data.topGainers;
        break;
      case 'losers':
        trends = data.topLosers;
        break;
      case 'mentioned':
        trends = data.mostMentioned;
        break;
      case 'trending':
        trends = data.trending;
        break;
      default:
        trends = [...data.trending, ...data.topGainers, ...data.topLosers, ...data.mostMentioned]
          .filter((trend, index, self) => self.findIndex(t => t.id === trend.id) === index);
    }

    if (searchTerm) {
      trends = trends.filter(trend =>
        trend.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trend.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filters.sentiment !== 'all') {
      trends = trends.filter(trend => trend.sentiment === filters.sentiment);
    }

    return trends;
  }, [data]);

  return {
    data,
    isLoading,
    lastUpdate,
    refreshData,
    getFilteredTrends
  };
}