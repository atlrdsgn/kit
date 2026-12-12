import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Heading } from './heading';

describe('Heading', () => {
  it('renders the heading level that matches the size', () => {
    const { rerender } = render(<Heading size='H2'>Section</Heading>);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Section',
    );

    rerender(<Heading size='H3'>Section</Heading>);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(
      'Section',
    );

    rerender(<Heading size='display'>Section</Heading>);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Section',
    );
  });

  it('keeps a consumer class after the kit classes', () => {
    render(
      <Heading
        className='is-custom'
        size='H1'>
        Title
      </Heading>,
    );
    expect(
      screen.getByRole('heading', { name: 'Title' }).className.trim(),
    ).toMatch(/is-custom$/);
  });
});
