import { render, screen } from '@testing-library/react';
import App from './App';

test('opens on the exam login page', () => {
  render(<App />);
  expect(screen.getByText('Attempt Now')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Enter Exam ID')).toBeInTheDocument();
});
