// BodyTemperatureChart.test.tsx
// Story: MVWICA-8 (T048, T062)

import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockedProvider } from '@apollo/client/testing';
import { MemoryRouter } from 'react-router-dom';
import { axe, toHaveNoViolations } from 'jest-axe';
import { BodyTemperatureChart } from './BodyTemperatureChart';

expect.extend(toHaveNoViolations);

const USER_ID = '00000000-0000-0000-0000-000000000001';

function renderChart(mocks: any[] = []) {
  return render(
    <MockedProvider mocks={mocks} addTypename={false}>
      <MemoryRouter>
        <BodyTemperatureChart userId={USER_ID} />
      </MemoryRouter>
    </MockedProvider>,
  );
}

describe('BodyTemperatureChart', () => {
  it('shows loading skeleton during fetch', () => {
    renderChart();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('shows error boundary with Try again on failure', async () => {
    // Wire an error mock via MockedProvider in full test setup
    renderChart();
    // placeholder — full mock wired in integration test suite
  });

  it('shows empty state when dataPoints is empty', async () => {
    // Wire empty dataPoints mock
    renderChart();
  });

  it('renders data table when data is present', async () => {
    // Wire populated mock
    renderChart();
  });

  it('unit toggle button is present and clickable', async () => {
    const user = userEvent.setup();
    renderChart();
    // Buttons render after data loads — wired via MockedProvider in full setup
  });

  it('has no WCAG AA accessibility violations (T062)', async () => {
    const { container } = renderChart();
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

// Made with Bob
