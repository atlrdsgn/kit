import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PassLink } from './passlink';

describe('PassLink', () => {
  it('adds noopener and noreferrer when the link opens a new tab', () => {
    render(
      <PassLink
        href='https://example.com'
        target='_blank'>
        Docs
      </PassLink>,
    );
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
  });

  it('keeps an author rel and still closes the opener relationship', () => {
    render(
      <PassLink
        href='https://example.com'
        target='_blank'
        rel='nofollow'>
        Docs
      </PassLink>,
    );
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute(
      'rel',
      'nofollow noopener noreferrer',
    );
  });

  it('does not force a rel on same-tab links', () => {
    render(<PassLink href='/docs'>Docs</PassLink>);
    expect(screen.getByRole('link', { name: 'Docs' })).not.toHaveAttribute(
      'rel',
    );
  });

  it('lets a consumer class override kit styles', () => {
    render(
      <PassLink
        href='/docs'
        className='is-custom'>
        Docs
      </PassLink>,
    );
    expect(
      screen.getByRole('link').className.trim().endsWith('is-custom'),
    ).toBe(true);
  });
});
