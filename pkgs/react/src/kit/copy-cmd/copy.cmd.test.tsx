import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CopyCommand } from './copy.cmd';

function mockClipboard(writeText: ReturnType<typeof vi.fn>) {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText },
  });
  return writeText;
}

describe('CopyCommand', () => {
  it('shows Copied after a successful copy', async () => {
    const writeText = mockClipboard(vi.fn().mockResolvedValue(undefined));
    render(<CopyCommand copytext='yarn add @atlrdsgn/kit' />);

    const button = screen.getByRole('button', { name: 'Copy to clipboard' });
    fireEvent.click(button);
    await waitFor(() => {
      expect(button).toHaveTextContent('Copied');
    });
    expect(writeText).toHaveBeenCalledWith('yarn add @atlrdsgn/kit');
  });

  it('reports a failure when the clipboard rejects the write', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    mockClipboard(vi.fn().mockRejectedValue(new Error('denied')));
    render(<CopyCommand copytext='yarn add @atlrdsgn/kit' />);

    const button = screen.getByRole('button', { name: 'Copy to clipboard' });
    fireEvent.click(button);
    await waitFor(() => {
      expect(button).toHaveTextContent('Failed to copy text');
    });
    expect(button).not.toHaveTextContent('Copied');
  });
});
