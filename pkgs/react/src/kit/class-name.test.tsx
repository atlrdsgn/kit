import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Banner } from './banner';
import { Button } from './button';
import { Chip } from './chip';
import { Container } from './container';
import { Flex } from './flex';
import { Section } from './section';
import { Space } from './space';
import { Switch } from './switch';
import { Text } from './text';
import { Slot } from './@utils/slot';

function expectCustomClassLast(element: Element) {
  const tokens = element.className.trim().split(/\s+/);
  expect(tokens.at(-1)).toBe('is-custom');
  expect(tokens.length).toBeGreaterThan(1);
}

describe('consumer class names', () => {
  it('keeps the consumer class after kit classes', () => {
    render(
      <div>
        <Button className='is-custom'>Press</Button>
        <Flex className='is-custom'>Flexed</Flex>
        <Text className='is-custom'>Copy</Text>
        <Banner className='is-custom'>Notice</Banner>
        <Chip className='is-custom'>Tag</Chip>
        <Container className='is-custom'>Inner</Container>
        <Section className='is-custom'>Block</Section>
        <Space
          className='is-custom'
          data-testid='space'
        />
        <Switch
          className='is-custom'
          aria-label='power'
        />
        <Slot className='is-custom'>
          <span>Slotted</span>
        </Slot>
      </div>,
    );

    expectCustomClassLast(screen.getByRole('button', { name: 'Press' }));
    expectCustomClassLast(screen.getByText('Flexed'));
    expectCustomClassLast(screen.getByText('Copy'));
    expectCustomClassLast(screen.getByText('Notice'));
    expectCustomClassLast(screen.getByText('Tag'));
    expectCustomClassLast(screen.getByText('Inner'));
    expectCustomClassLast(screen.getByText('Block'));
    expectCustomClassLast(screen.getByTestId('space'));
    expectCustomClassLast(screen.getByRole('switch', { name: 'power' }));
    expectCustomClassLast(screen.getByText('Slotted'));
  });
});
