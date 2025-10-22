import React, { useState } from 'react';
import { TrendingUp, TrendingDown, MessageCircle, BarChart3, Eye } from 'lucide-react';
import { CryptoTrend } from '../types';
import MiniChart from './MiniChart';

interface CryptoCardProps {
  trend: CryptoTrend;
  onClick: (trend: CryptoTrend) => void;
}

export default function CryptoCard({ trend, onClick }: CryptoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  const formatPrice = (price: number) => {
    if (price > 1000) return `$${price.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
    if (price > 1) return `$${price.toFixed(2)}`;
    return `$${price.toFixed(4)}`;
  };

  const formatVolume = (volume: number) => {
    if (volume > 1e9) return `$${(volume / 1e9).toFixed(1)}B`;
    if (volume > 1e6) return `$${(volume / 1e6).toFixed(1)}M`;
    if (volume > 1e3) return `$${(volume / 1e3).toFixed(1)}K`;
    return `$${volume.toFixed(0)}`;
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish': return 'text-green-400';
      case 'bearish': return 'text-red-400';
      default: return 'text-yellow-400';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish': return <TrendingUp className="w-4 h-4" />;
      case 'bearish': return <TrendingDown className="w-4 h-4" />;
      default: return <BarChart3 className="w-4 h-4" />;
    }
  };

  return (
    <div
      className={`trend-card group transform transition-all duration-300 ${
        isHovered ? 'scale-105 shadow-2xl shadow-blue-500/20' : ''
      }`}
      onClick={() => onClick(trend)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
            {trend.symbol.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-white">{trend.symbol}</h3>
            <p className="text-xs text-gray-400">{trend.name}</p>
          </div>
        </div>
        
        <div className={`flex items-center gap-1 ${getSentimentColor(trend.sentiment)}`}>
          {getSentimentIcon(trend.sentiment)}
          <span className="text-xs font-medium capitalize">{trend.sentiment}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <p className="text-lg font-bold text-white">{formatPrice(trend.price)}</p>
          <p className={`text-sm ${trend.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {trend.change24h >= 0 ? '+' : ''}{trend.change24h.toFixed(2)}%
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Volume</p>
          <p className="text-sm text-white">{formatVolume(trend.volume)}</p>
        </div>
      </div>

      <div className="mb-3">
        <MiniChart data={trend.chartData} />
      </div>

      <div className="flex items-center justify-between text-xs text-gray-400">
        <div className="flex items-center gap-1">
          <MessageCircle className="w-3 h-3" />
          <span>{trend.mentions.toLocaleString()} mentions</span>
        </div>
        
        <div className="flex items-center gap-1">
          <Eye className="w-3 h-3" />
          <span>Score: {trend.trendScore.toFixed(0)}</span>
        </div>
      </div>

      <div className="mt-2 w-full bg-gray-700 rounded-full h-1">
        <div
          className="bg-gradient-to-r from-blue-400 to-purple-500 h-1 rounded-full transition-all duration-500"
          style={{ width: `${Math.min(trend.trendScore, 100)}%` }}
        />
      </div>
    </div>
  );
}