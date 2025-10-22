import { CryptoTrend, TrendData } from '../types';

const cryptoSymbols = [
  { symbol: 'BTC', name: 'Bitcoin' },
  { symbol: 'ETH', name: 'Ethereum' },
  { symbol: 'SOL', name: 'Solana' },
  { symbol: 'ADA', name: 'Cardano' },
  { symbol: 'DOT', name: 'Polkadot' },
  { symbol: 'MATIC', name: 'Polygon' },
  { symbol: 'LINK', name: 'Chainlink' },
  { symbol: 'UNI', name: 'Uniswap' },
  { symbol: 'AVAX', name: 'Avalanche' },
  { symbol: 'ATOM', name: 'Cosmos' },
];

function generateRandomPrice(base: number): number {
  return base * (0.8 + Math.random() * 0.4);
}

function generateChartData(): Array<{ time: string; price: number; volume: number }> {
  const data = [];
  const now = new Date();
  const basePrice = 40000 + Math.random() * 20000;
  
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const price = generateRandomPrice(basePrice);
    const volume = Math.random() * 1000000;
    
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      price,
      volume
    });
  }
  
  return data;
}

function generateCryptoTrend(crypto: typeof cryptoSymbols[0], index: number): CryptoTrend {
  const price = generateRandomPrice(index === 0 ? 65000 : index === 1 ? 3500 : 100);
  const change24h = (Math.random() - 0.5) * 20;
  const mentions = Math.floor(Math.random() * 10000) + 100;
  const sentiments: ('bullish' | 'bearish' | 'neutral')[] = ['bullish', 'bearish', 'neutral'];
  
  return {
    id: crypto.symbol,
    symbol: crypto.symbol,
    name: crypto.name,
    price,
    change24h,
    volume: Math.random() * 1000000000,
    sentiment: sentiments[Math.floor(Math.random() * sentiments.length)],
    mentions,
    trendScore: Math.random() * 100,
    chartData: generateChartData()
  };
}

export function generateMockData(): TrendData {
  const allTrends = cryptoSymbols.map(generateCryptoTrend);
  
  return {
    trending: allTrends.slice(0, 5),
    topGainers: allTrends.filter(t => t.change24h > 0).slice(0, 5),
    topLosers: allTrends.filter(t => t.change24h < 0).slice(0, 5),
    mostMentioned: [...allTrends].sort((a, b) => b.mentions - a.mentions).slice(0, 5)
  };
}

export function updateMockData(current: TrendData): TrendData {
  return {
    trending: current.trending.map(trend => ({
      ...trend,
      price: generateRandomPrice(trend.price),
      change24h: trend.change24h + (Math.random() - 0.5) * 2,
      mentions: trend.mentions + Math.floor((Math.random() - 0.5) * 100),
      chartData: [...trend.chartData.slice(1), {
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        price: generateRandomPrice(trend.price),
        volume: Math.random() * 1000000
      }]
    })),
    topGainers: current.topGainers.map(trend => ({
      ...trend,
      price: generateRandomPrice(trend.price),
      change24h: Math.abs(trend.change24h) + (Math.random() * 2),
    })),
    topLosers: current.topLosers.map(trend => ({
      ...trend,
      price: generateRandomPrice(trend.price),
      change24h: -Math.abs(trend.change24h) - (Math.random() * 2),
    })),
    mostMentioned: current.mostMentioned.map(trend => ({
      ...trend,
      mentions: trend.mentions + Math.floor((Math.random() - 0.5) * 200),
    }))
  };
}