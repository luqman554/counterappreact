import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('increments, decrements, and resets the counter', async () => {
  render(<App />);

  expect(screen.getByText('0')).toBeInTheDocument();

  const incrementButton = screen.getByRole('button', { name: /increment/i });
  const decrementButton = screen.getByRole('button', { name: /decrement/i });
  const resetButton = screen.getByRole('button', { name: /reset/i });

  await userEvent.click(incrementButton);
  await userEvent.click(incrementButton);
  expect(screen.getByText('2')).toBeInTheDocument();

  await userEvent.click(decrementButton);
  expect(screen.getByText('1')).toBeInTheDocument();

  await userEvent.click(resetButton);
  expect(screen.getByText('0')).toBeInTheDocument();
});
