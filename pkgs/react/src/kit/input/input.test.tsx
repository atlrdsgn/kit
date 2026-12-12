import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Input } from './input';

describe('Input', () => {
  it('keeps password, email, and search types', () => {
    const { rerender } = render(
      <Input
        type='password'
        aria-label='secret'
      />,
    );
    expect(screen.getByLabelText('secret')).toHaveAttribute('type', 'password');

    rerender(
      <Input
        type='email'
        aria-label='secret'
      />,
    );
    expect(screen.getByLabelText('secret')).toHaveAttribute('type', 'email');

    rerender(
      <Input
        type='search'
        aria-label='secret'
      />,
    );
    expect(screen.getByLabelText('secret')).toHaveAttribute('type', 'search');
  });

  it('renders number inputs as numeric fields without leaking style props', () => {
    render(
      <Input
        type='number'
        aria-label='count'
        variant='jade'
        inputSize='md'
        autoFocus
        className='is-custom'
      />,
    );
    const field = screen.getByLabelText('count');
    expect(field).toHaveAttribute('type', 'number');
    expect(field).toHaveAttribute('inputmode', 'numeric');
    expect(field).toHaveAttribute('pattern', '[0-9]*');
    expect(field).not.toHaveAttribute('variant');
    expect(field).not.toHaveAttribute('inputsize');
    expect(field).toHaveFocus();
    expect(field.className.trim().endsWith('is-custom')).toBe(true);
  });
});
