import { describe, expect, it } from 'vitest';
import { wrapToFlexWrap } from './stack';

describe('wrapToFlexWrap', () => {
  it('maps both boolean values, including false', () => {
    expect(wrapToFlexWrap(true)).toBe('wrap');
    expect(wrapToFlexWrap(false)).toBe('nowrap');
    expect(wrapToFlexWrap(undefined)).toBeUndefined();
  });
});
