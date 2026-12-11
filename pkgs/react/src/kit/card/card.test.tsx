import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './card';

describe('Card.Header', () => {
  it('renders the requested heading level without a level attribute', () => {
    render(<Card.Header level='H3'>Title</Card.Header>);
    const heading = screen.getByRole('heading', { level: 3 });
    expect(heading).toHaveTextContent('Title');
    expect(heading).not.toHaveAttribute('level');
  });
});
