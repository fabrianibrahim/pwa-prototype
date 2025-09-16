import { render, screen } from '@testing-library/react';
import { App } from './App.jsx';

describe('App', () => {
  test('renders heading and status', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /pwa prototype/i })).toBeInTheDocument();
    expect(screen.getByText(/status:/i)).toBeInTheDocument();
  });
});
