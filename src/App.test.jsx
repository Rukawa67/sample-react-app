import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import App from './App';
import { packages, stack } from './data/stack';

function renderAt(path) {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  return user;
}

const pageTitle = () => screen.getByRole('heading', { level: 1 });
const navLink = (name) =>
  within(screen.getByRole('navigation')).getByRole('link', { name });

describe('routes', () => {
  it.each([
    ['/', 'A tour of a React single-page app'],
    ['/stack', 'Tech stack'],
    ['/about', 'About'],
    ['/contact', 'Contact'],
  ])('shows the page for %s', (path, title) => {
    renderAt(path);

    expect(pageTitle()).toHaveTextContent(title);
  });

  it.each(stack)('shows the $name page with its source code', ({ slug, name, snippetTitle, code }) => {
    renderAt(`/stack/${slug}`);

    expect(pageTitle()).toHaveTextContent(name);
    expect(screen.getByRole('figure')).toHaveTextContent(snippetTitle);
    expect(screen.getByRole('figure').querySelector('code').textContent).toBe(code.trim());
  });

  it.each(['/missing', '/a/b/c'])('shows "Page not found" for %s', (path) => {
    renderAt(path);

    expect(pageTitle()).toHaveTextContent('Page not found');
    expect(screen.getByText(path)).toBeInTheDocument();
  });

  it('shows "Page not found" for an unknown tool', () => {
    renderAt('/stack/unknown');

    expect(pageTitle()).toHaveTextContent('Page not found');
  });
});

describe('navigation', () => {
  it('changes page and marks the active link', async () => {
    const user = renderAt('/');

    await user.click(navLink('About'));

    expect(pageTitle()).toHaveTextContent('About');
    expect(navLink('About')).toHaveAttribute('aria-current', 'page');
    expect(navLink('Home')).not.toHaveAttribute('aria-current');
  });

  it('keeps Stack active on a tool page', () => {
    renderAt('/stack/vite');

    expect(navLink('Stack')).toHaveAttribute('aria-current', 'page');
  });

  it('opens a tool from its card and returns to the list', async () => {
    const user = renderAt('/');

    await user.click(screen.getByRole('link', { name: /^React Router/ }));
    expect(pageTitle()).toHaveTextContent('React Router');

    await user.click(screen.getByRole('link', { name: /All tools/ }));
    expect(pageTitle()).toHaveTextContent('Tech stack');
  });

  it('returns home from the "Page not found" view', async () => {
    const user = renderAt('/missing');

    await user.click(screen.getByRole('link', { name: 'Back to home' }));

    expect(pageTitle()).toHaveTextContent('A tour of a React single-page app');
  });
});

describe('content', () => {
  it('lists every package on the Stack page', () => {
    renderAt('/stack');
    const table = screen.getByRole('table');

    expect(packages.length).toBeGreaterThan(0);
    for (const { name } of packages) {
      expect(within(table).getByText(name)).toBeInTheDocument();
    }
  });

  it('links to an email address on the Contact page', () => {
    renderAt('/contact');
    const link = within(screen.getByRole('main')).getByRole('link');

    expect(link).toHaveAttribute('href', `mailto:${link.textContent}`);
  });
});
