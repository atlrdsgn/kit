import React, { useState, useEffect, useCallback } from 'react';
import { type KitMode, KitContext } from './context';
import type { ThemeColour } from '../theme';
import { kitColour, darkKitColour } from '../colour';
import { themes } from '../theme/kit.css';

interface ProviderProps {
  children: React.ReactNode;
  defaultTheme?: KitMode;
  background?: ThemeColour;
}

export type KitProviderProps = ProviderProps &
  React.HTMLAttributes<HTMLDivElement>;

export type ResolvedKitTheme = 'light' | 'dark';

/**
 * `system` follows the OS preference. `light` and `dark` are explicit.
 * The selected mode is kept as-is so callers can tell a chosen system
 * theme apart from a resolved light or dark theme.
 */
export function resolveKitTheme(
  mode: KitMode,
  systemTheme: ResolvedKitTheme,
): ResolvedKitTheme {
  return mode === 'system' ? systemTheme : mode;
}

export const KitProvider: React.FC<KitProviderProps> = ({
  children,
  // Sets the default theme to 'system'
  defaultTheme = 'system',
  background = 'carbon2',
}: React.PropsWithChildren<KitProviderProps>) => {
  const [kitTheme, setTheme] = useState<KitMode>(defaultTheme);
  const [systemTheme, setSystemTheme] = useState<ResolvedKitTheme>('light');

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      setSystemTheme(media.matches ? 'dark' : 'light');
    };
    apply();
    media.addEventListener('change', apply);
    return () => {
      media.removeEventListener('change', apply);
    };
  }, []);

  const resolvedTheme = resolveKitTheme(kitTheme, systemTheme);

  const toggleTheme = useCallback((mode: KitMode) => {
    setTheme(mode);
  }, []);

  const appColor =
    resolvedTheme === 'light'
      ? kitColour[background]
      : darkKitColour[background];

  return (
    <KitContext.Provider value={{ theme: kitTheme, toggleTheme }}>
      <div
        data-theme={resolvedTheme}
        data-kit-mode={kitTheme}
        className={`${themes.base} ${themes[resolvedTheme]}`}
        style={{ backgroundColor: appColor }}>
        {children}
      </div>
    </KitContext.Provider>
  );
};
