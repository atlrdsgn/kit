import { describe, expect, it } from 'vitest';
import { colorModeSelectors } from './mode';
import { themes } from '../theme/kit.css';

describe('colorModeSelectors', () => {
  it('targets the theme class on an ancestor', () => {
    expect(colorModeSelectors.light).toBe(`.${themes.light} &`);
    expect(colorModeSelectors.dark).toBe(`.${themes.dark} &`);
    expect(colorModeSelectors.light.startsWith('.')).toBe(true);
    expect(colorModeSelectors.dark.startsWith('.')).toBe(true);
  });
});
