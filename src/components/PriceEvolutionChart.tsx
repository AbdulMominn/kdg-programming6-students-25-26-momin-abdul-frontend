import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';
import { format } from 'date-fns';
import type { PriceEvolutionPoint, PriceCategory } from '../model/models.ts';

const PRICE_RANGE_COLORS: Record<PriceCategory, string> = {
  CHEAP: '#4caf50',
  REGULAR: '#2196f3',
  EXPENSIVE: '#ff9800',
  PREMIUM: '#9c27b0',
};

interface PriceEvolutionChartProps {
  data: PriceEvolutionPoint[];
}

export default function PriceEvolutionChart({ data }: PriceEvolutionChartProps) {
  if (!data.length) {
    return <p>No price history data available for this restaurant yet.</p>;
  }

  const sortedData = [...data].sort(
      (a, b) => new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime()
  );

  const currentRange = sortedData[sortedData.length - 1];
  const previousRange = sortedData.length > 1 ? sortedData[sortedData.length - 2] : null;
  const hasChangedRange = previousRange && previousRange.priceRange !== currentRange.priceRange;

  return (
      <div style={{ padding: '1.5rem', backgroundColor: 'black', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <h3 style={{ margin: 0 }}>Price Range Evolution</h3>
          <span style={{
            backgroundColor: PRICE_RANGE_COLORS[currentRange.priceRange],
            color: 'white',
            padding: '4px 12px',
            borderRadius: '20px',
            fontWeight: 'bold',
          }}>
          Current: {currentRange.priceRangeSymbol}
        </span>
        </div>

        {hasChangedRange && (
            <div style={{
              backgroundColor: '#fff3cd',
              color: '#856404',
              padding: '8px 12px',
              borderRadius: '8px',
              marginBottom: '0.5rem',
            }}>
              Price range changed from {previousRange.priceRangeSymbol} to {currentRange.priceRangeSymbol}
            </div>
        )}

        <p style={{ color: 'white', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          Average menu price over time (adjusted for current price criteria)
        </p>

        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={sortedData}>
              <XAxis
                  dataKey="recordedAt"
                  tickFormatter={date => format(new Date(date), 'dd/MM/yyyy')}
                  minTickGap={20}
                  tick={{ fill: 'white' }}
              />
              <YAxis
                  dataKey="averageMenuPrice"
                  tickFormatter={v => `€${v}`}
                  tick={{ fill: 'white' }}
              />
              <Tooltip
                  labelFormatter={date => format(new Date(date), 'dd/MM/yyyy')}
                  formatter={(value: number) => [`€${value}`, 'Avg. Price']}
                  contentStyle={{
                    backgroundColor: '#000000',
                    border: '3px solid #444',
                    borderRadius:"20px",
                    color: '#fff',
                  }}
                  labelStyle={{
                    color: '#fff',
                  }}
                  itemStyle={{
                    color: '#fff',
                  }}
              />
              <Line
                  type="monotone"
                  dataKey="averageMenuPrice"
                  stroke={PRICE_RANGE_COLORS[currentRange.priceRange]}
                  strokeWidth={3}
                  dot={({ payload }) => (
                      <ReferenceDot
                          x={payload.recordedAt}
                          y={payload.averageMenuPrice}
                          r={6}
                          fill={PRICE_RANGE_COLORS[payload.priceRange]}
                          stroke="#fff"
                          strokeWidth={2}
                      />
                  )}
                  isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {(['CHEAP', 'REGULAR', 'EXPENSIVE', 'PREMIUM'] as PriceCategory[]).map(range => (
              <div key={range} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <span style={{
              width: 16,
              height: 16,
              borderRadius: '50%',
              backgroundColor: PRICE_RANGE_COLORS[range],
              display: 'inline-block',
            }} />
                <span style={{ fontSize: '0.8rem' }}>
              {range.charAt(0) + range.slice(1).toLowerCase()}
            </span>
              </div>
          ))}
        </div>
      </div>
  );
}