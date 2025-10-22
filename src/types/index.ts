export interface CryptoTrend {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume: number;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  mentions: number;
  trendScore: number;
  chartData: Array<{ time: string; price: number; volume: number }>;
}

export interface TrendData {
  trending: CryptoTrend[];
  topGainers: CryptoTrend[];
  topLosers: CryptoTrend[];
  mostMentioned: CryptoTrend[];
}

export interface FilterOptions {
  category: 'all' | 'trending' | 'gainers' | 'losers' | 'mentioned';
  timeframe: '1h' | '24h' | '7d' | '30d';
  sentiment: 'all' | 'bullish' | 'bearish' | 'neutral';
}