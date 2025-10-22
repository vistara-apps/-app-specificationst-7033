import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface MiniChartProps {
  data: Array<{ time: string; price: number; volume: number }>;
}

export default function MiniChart({ data }: MiniChartProps) {
  const isPositiveTrend = data.length > 1 && data[data.length - 1].price > data[0].price;

  return (
    <div className="h-12 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="price"
            stroke={isPositiveTrend ? '#10b981' : '#ef4444'}
            strokeWidth={2}
            dot={false}
            strokeDasharray={0}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}