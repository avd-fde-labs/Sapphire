// BodyTemperatureChart.types.ts
// Story: MVWICA-8 (T043)

export type TemperatureUnit = 'CELSIUS' | 'FAHRENHEIT';
export type ChartRange = 'DAY' | 'WEEK' | 'MONTH';

export interface TemperatureDataPoint {
  timestamp: string;
  minValue: number;
  maxValue: number;
  avgValue: number;
  recordCount: number;
}

export interface TemperatureChartData {
  userId: string;
  range: ChartRange;
  from: string;
  to: string;
  unit: TemperatureUnit;
  dataPoints: TemperatureDataPoint[];
}

export interface BodyTemperatureChartProps {
  userId: string;
}

// Made with Bob
