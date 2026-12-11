import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useGoogleFont } from './use-google-fonts';

describe('useGoogleFont', () => {
  it('preconnects to the font host with a valid crossorigin value', () => {
    renderHook(() => useGoogleFont('Inter'));
    const gstatic = document.querySelector(
      'link[href="https://fonts.gstatic.com"]',
    );
    expect(gstatic).toHaveAttribute('rel', 'preconnect');
    expect(gstatic).toHaveAttribute('crossorigin', 'anonymous');
  });
});
