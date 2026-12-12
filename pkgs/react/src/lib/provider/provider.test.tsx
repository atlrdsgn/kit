import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { KitProvider } from './provider';
import { useTheme } from './context';

function ThemeProbe() {
  const { theme, toggleTheme } = useTheme();
  return (
    <>
      <span data-testid='mode'>{theme}</span>
      <button
        type='button'
        onClick={() => toggleTheme('system')}>
        use-system
      </button>
      <button
        type='button'
        onClick={() => toggleTheme('light')}>
        use-light
      </button>
      <button
        type='button'
        onClick={() => toggleTheme('dark')}>
        use-dark
      </button>
    </>
  );
}

function mockColorScheme(matches: boolean) {
  let dark = matches;
  const listeners = new Set<(event: { matches: boolean }) => void>();
  window.matchMedia = ((query: string) => ({
    get matches() {
      return query.includes('prefers-color-scheme: dark') ? dark : false;
    },
    media: query,
    onchange: null,
    addEventListener: (
      _type: string,
      listener: (event: { matches: boolean }) => void,
    ) => {
      listeners.add(listener);
    },
    removeEventListener: (
      _type: string,
      listener: (event: { matches: boolean }) => void,
    ) => {
      listeners.delete(listener);
    },
    addListener: (listener: (event: { matches: boolean }) => void) => {
      listeners.add(listener);
    },
    removeListener: (listener: (event: { matches: boolean }) => void) => {
      listeners.delete(listener);
    },
    dispatchEvent: () => true,
  })) as typeof window.matchMedia;

  return {
    setDark(next: boolean) {
      dark = next;
      listeners.forEach((listener) => listener({ matches: next }));
    },
  };
}

function provider() {
  const node = document.querySelector('[data-kit-mode]');
  if (!node) throw new Error('KitProvider root was not rendered');
  return node;
}

describe('KitProvider', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('applies the mode passed to toggleTheme instead of cycling on its own', async () => {
    mockColorScheme(true);
    const user = userEvent.setup();
    render(
      <KitProvider defaultTheme='light'>
        <ThemeProbe />
      </KitProvider>,
    );

    expect(screen.getByTestId('mode')).toHaveTextContent('light');
    expect(provider()).toHaveAttribute('data-theme', 'light');

    await user.click(screen.getByRole('button', { name: 'use-dark' }));
    expect(screen.getByTestId('mode')).toHaveTextContent('dark');
    expect(provider()).toHaveAttribute('data-theme', 'dark');
    expect(provider()).toHaveAttribute('data-kit-mode', 'dark');
  });

  it('keeps system selected and follows the OS preference', async () => {
    const media = mockColorScheme(true);
    const user = userEvent.setup();
    render(
      <KitProvider defaultTheme='dark'>
        <ThemeProbe />
      </KitProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'use-system' }));
    expect(screen.getByTestId('mode')).toHaveTextContent('system');
    expect(provider()).toHaveAttribute('data-kit-mode', 'system');
    expect(provider()).toHaveAttribute('data-theme', 'dark');

    media.setDark(false);
    await waitFor(() => {
      expect(provider()).toHaveAttribute('data-theme', 'light');
    });
    expect(screen.getByTestId('mode')).toHaveTextContent('system');
  });

  it('throws when useTheme is used outside KitProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<ThemeProbe />)).toThrow(/KitProvider/);
    spy.mockRestore();
  });
});
