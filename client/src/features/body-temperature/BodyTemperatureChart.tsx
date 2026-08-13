// BodyTemperatureChart.tsx
// Story: MVWICA-8 (T046)

import React from 'react';
import type { BodyTemperatureChartProps, ChartRange, TemperatureUnit } from './BodyTemperatureChart.types';
import { useBodyTemperature } from './useBodyTemperature';

const RANGES: ChartRange[] = ['DAY', 'WEEK', 'MONTH'];
const UNITS: TemperatureUnit[] = ['CELSIUS', 'FAHRENHEIT'];

/**
 * Body temperature trend chart component.
 *
 * States: loading skeleton | error boundary with retry | empty state | data table.
 * Time-range selector encodes selection in URL param (FR-022).
 * Unit toggle fires updateTemperatureUnitPreference mutation (FR-023).
 */
export function BodyTemperatureChart({ userId }: BodyTemperatureChartProps) {
  const today = new Date().toISOString().slice(0, 10);

  const { chartData, loading, error, range, setRange, setUnit } = useBodyTemperature({
    userId,
    from: today,
    to: today,
  });

  // Loading skeleton (FR-025)
  if (loading && !chartData) {
    return (
      <div aria-label="Loading temperature chart" role="status" data-testid="chart-skeleton"
           className="animate-pulse bg-muted rounded h-60" />
    );
  }

  // Error boundary with retry (FR-025)
  if (error) {
    return (
      <div role="alert" className="p-4 border border-destructive rounded">
        <p className="text-destructive">Failed to load temperature data.</p>
        <button type="button" className="mt-2 underline" onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    );
  }

  // Empty state (FR-025, FR-018)
  if (!chartData || chartData.dataPoints.length === 0) {
    return (
      <div data-testid="empty-state" className="p-4 text-muted-foreground">
        No temperature data available for the selected range.
      </div>
    );
  }

  const unitLabel = chartData.unit === 'CELSIUS' ? '°C' : '°F';

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Body Temperature</h2>

      {/* Range selector — FR-022 */}
      <div role="group" aria-label="Select time range" className="flex gap-2">
        {RANGES.map(r => (
          <button key={r} type="button" aria-pressed={range === r}
                  className={`px-3 py-1 rounded border ${range === r ? 'bg-primary text-primary-foreground' : ''}`}
                  onClick={() => setRange(r)}>
            {r}
          </button>
        ))}
      </div>

      {/* Unit toggle — FR-023 */}
      <div role="group" aria-label="Select temperature unit" className="flex gap-2">
        {UNITS.map(u => (
          <button key={u} type="button" aria-pressed={chartData.unit === u}
                  className={`px-3 py-1 rounded border ${chartData.unit === u ? 'bg-primary text-primary-foreground' : ''}`}
                  onClick={() => setUnit(u)}>
            {u === 'CELSIUS' ? '°C' : '°F'}
          </button>
        ))}
      </div>

      {/* Data table */}
      <table aria-label="Temperature trend data" className="w-full text-sm border-collapse">
        <thead>
          <tr>
            <th scope="col" className="text-left p-2 border-b">Time</th>
            <th scope="col" className="text-right p-2 border-b">Min {unitLabel}</th>
            <th scope="col" className="text-right p-2 border-b">Avg {unitLabel}</th>
            <th scope="col" className="text-right p-2 border-b">Max {unitLabel}</th>
          </tr>
        </thead>
        <tbody>
          {chartData.dataPoints.map(dp => (
            <tr key={dp.timestamp}>
              <td className="p-2">{new Date(dp.timestamp).toLocaleString()}</td>
              <td className="p-2 text-right">{dp.minValue.toFixed(1)}</td>
              <td className="p-2 text-right">{dp.avgValue.toFixed(1)}</td>
              <td className="p-2 text-right">{dp.maxValue.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Made with Bob
