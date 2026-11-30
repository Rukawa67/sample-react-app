import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { describe, expect, it } from 'vitest';
import ReactDemo from './ReactDemo';
import RouterDemo from './RouterDemo';
import TailwindDemo from './TailwindDemo';

function CurrentQuery() {
  return <output>{useLocation().search}</output>;
}

function renderRouterDemo(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <RouterDemo />
      <CurrentQuery />
    </MemoryRouter>,
  );
}

const button = (name) => screen.getByRole('button', { name });

describe('ReactDemo', () => {
  it('counts clicks', async () => {
    const user = userEvent.setup();
    render(<ReactDemo />);

    await user.click(button('Clicked 0 times'));
    await user.click(button('Clicked 1 time'));

    expect(button('Clicked 2 times')).toBeInTheDocument();
  });
});

describe('RouterDemo', () => {
  it('starts with nothing selected', () => {
    renderRouterDemo();

    expect(screen.getByText('Value read from the URL: none yet')).toBeInTheDocument();
    expect(screen.queryByRole('button', { pressed: true })).not.toBeInTheDocument();
  });

  it('saves the choice in the URL', async () => {
    const user = userEvent.setup();
    renderRouterDemo();

    await user.click(button('banana'));

    expect(screen.getByRole('status')).toHaveTextContent('?fruit=banana');
    expect(screen.getByText('Value read from the URL: banana')).toBeInTheDocument();
    expect(button('banana')).toHaveAttribute('aria-pressed', 'true');
  });

  it('reads the choice from the URL', () => {
    renderRouterDemo('/?fruit=cherry');

    expect(button('cherry')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Value read from the URL: cherry')).toBeInTheDocument();
  });
});

describe('TailwindDemo', () => {
  it('applies the selected style', async () => {
    const user = userEvent.setup();
    render(<TailwindDemo />);

    expect(screen.getByText(/bg-brand text-white/)).toHaveClass('bg-brand');

    await user.click(button('Gradient'));

    expect(screen.getByText(/bg-gradient-to-r/)).toHaveClass('bg-gradient-to-r');
    expect(button('Gradient')).toHaveAttribute('aria-pressed', 'true');
    expect(button('Brand')).toHaveAttribute('aria-pressed', 'false');
  });
});
