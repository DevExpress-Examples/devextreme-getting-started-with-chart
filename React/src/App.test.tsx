import { render } from '@testing-library/react';
import App from './App.tsx';

HTMLCanvasElement.prototype.toDataURL = () => 'data:,';

test('renders the DevExtreme chart', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.dxc-chart')).toBeInTheDocument();
});
