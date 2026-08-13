// useBodyTemperature.ts
// Story: MVWICA-8 (T045)

import { useQuery, useMutation, gql } from '@apollo/client';
import { useSearchParams } from 'react-router-dom';
import type { ChartRange, TemperatureUnit } from './BodyTemperatureChart.types';

const GET_TEMPERATURE_CHART = gql`
  query GetTemperatureChart(
    $userId: ID!
    $range: ChartRange!
    $from: String!
    $to: String!
    $unit: TemperatureUnit
  ) {
    temperatureChart(userId: $userId, range: $range, from: $from, to: $to, unit: $unit) {
      userId range from to unit
      dataPoints { timestamp minValue maxValue avgValue recordCount }
    }
  }
`;

const UPDATE_UNIT_PREFERENCE = gql`
  mutation UpdateTemperatureUnitPreference($input: UpdateTemperatureUnitPreferenceInput!) {
    updateTemperatureUnitPreference(input: $input) {
      unit
      errors { field message }
    }
  }
`;

interface UseBodyTemperatureOptions {
  userId: string;
  from: string;
  to: string;
  unit?: TemperatureUnit;
}

/**
 * Custom hook encapsulating temperature chart data fetching and unit preference management.
 * Encodes the selected time range in the URL query param (FR-022).
 */
export function useBodyTemperature({ userId, from, to, unit }: UseBodyTemperatureOptions) {
  const [searchParams, setSearchParams] = useSearchParams();
  const range: ChartRange = (searchParams.get('range') as ChartRange) ?? 'DAY';

  const { data, loading, error } = useQuery(GET_TEMPERATURE_CHART, {
    variables: { userId, range, from, to, unit },
    fetchPolicy: 'cache-and-network',
  });

  const [updateUnitPreference, { loading: mutationLoading }] = useMutation(UPDATE_UNIT_PREFERENCE);

  const setRange = (newRange: ChartRange) => {
    setSearchParams(params => {
      params.set('range', newRange);
      return params;
    });
  };

  const setUnit = (newUnit: TemperatureUnit) => {
    updateUnitPreference({ variables: { input: { unit: newUnit } } });
  };

  return {
    chartData: data?.temperatureChart ?? null,
    loading,
    error,
    range,
    setRange,
    setUnit,
    mutationLoading,
  };
}

// Made with Bob
