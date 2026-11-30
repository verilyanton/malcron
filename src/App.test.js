import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the site title', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', {
      name: /association for the study of chronic diseases/i,
    })
  ).toBeInTheDocument();
});
