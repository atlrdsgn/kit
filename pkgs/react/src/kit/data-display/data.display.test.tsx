import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DataDisplay } from './data.display';

describe('DataDisplay', () => {
  it('points each label at its own value', () => {
    render(
      <>
        <DataDisplay
          label='First'
          value='1'
        />
        <DataDisplay
          label='Second'
          value='2'
          className='is-custom'
        />
      </>,
    );

    const first = screen.getByText('1');
    const second = screen.getByText('2');
    const firstLabel = screen.getByText('First').closest('label');
    const secondLabel = screen.getByText('Second').closest('label');

    expect(firstLabel).toHaveAttribute('for', first.id);
    expect(secondLabel).toHaveAttribute('for', second.id);
    expect(first.id).not.toBe(second.id);
    expect(first.id).not.toBe('label');
    expect(second.className.trim().endsWith('is-custom')).toBe(true);
  });
});
