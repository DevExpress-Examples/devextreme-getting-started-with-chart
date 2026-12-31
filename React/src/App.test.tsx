import { render } from '@testing-library/react';
import App from './App.tsx';

// jsdom has no canvas, and the chart's export format check fails without toDataURL
HTMLCanvasElement.prototype.toDataURL = () => 'data:,';

test('renders the DevExtreme chart', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.dxc-chart')).toBeInTheDocument();
});
