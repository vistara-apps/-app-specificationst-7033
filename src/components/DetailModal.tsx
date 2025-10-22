import React from 'react';
import { X, TrendingUp, TrendingDown, BarChart3, MessageCircle, Volume2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { CryptoTrend } from '../types';

interface DetailModalProps {
  trend: CryptoTrend | null;
  onClose: () => void;
}

export default function DetailModal({ trend, onClose }: DetailModalProps) {
  if (!trend) return null;

  const formatPrice = (price: number) => {
    if (price > 1000) return `$${price.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
    if (price > 1) return `$${price.toFixed(2)}`;
    return `$${price.toFixed(4)}`;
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
      case 'bullish': return <TrendingUp className="w-5 h-5" />;
      case 'bearish': return <TrendingDown className="w-5 h-5" />;
      default: return <BarChart3 className="w-5 h-5" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="glass-card w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                {trend.symbol.charAt(0)}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{trend.symbol}</h2>
                <p className="text-gray-400">{trend.name}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                <span className="text-sm font-medium text-gray-400">Current Price</span>
              </div>
              <p className="text-2xl font-bold text-white">{formatPrice(trend.price)}</p>
              <p className={`text-sm ${trend.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {trend.change24h >= 0 ? '+' : ''}{trend.change24h.toFixed(2)}% (24h)
              </p>
            </div>

            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <MessageCircle className="w-5 h-5 text-purple-400" />
                <span className="text-sm font-medium text-gray-400">X Mentions</span>
              </div>
              <p className="text-2xl font-bold text-white">{trend.mentions.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Last 24h</p>
            </div>

            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                {getSentimentIcon(trend.sentiment)}
                <span className="text-sm font-medium text-gray-400">Sentiment</span>
              </div>
              <p className={`text-xl font-bold capitalize ${getSentimentColor(trend.sentiment)}`}>
                {trend.sentiment}
              </p>
              <p className="text-sm text-gray-400">Trend Score: {trend.trendScore.toFixed(0)}</p>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">24H Price Chart</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trend.chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#9ca3af"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="#9ca3af"
                    fontSize={12}
                    tickFormatter={(value) => formatPrice(value)}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(30, 41, 59, 0.9)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    formatter={(value: number) => [formatPrice(value), 'Price']}
                  />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="glass-card p-4">
              <h4 className="font-semibold text-white mb-3">Trading Volume</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">24h Volume:</span>
                  <span className="text-white">${(trend.volume / 1e6).toFixed(1)}M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Market Cap:</span>
                  <span className="text-white">${(trend.volume * 2.5 / 1e9).toFixed(1)}B</span>
                </div>
              </div>
            </div>

            <div className="glass-card p-4">
              <h4 className="font-semibold text-white mb-3">Social Metrics</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Mentions Growth:</span>
                  <span className="text-green-400">+{Math.floor(Math.random() * 50 + 10)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Engagement Rate:</span>
                  <span className="text-white">{(Math.random() * 5 + 2).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}