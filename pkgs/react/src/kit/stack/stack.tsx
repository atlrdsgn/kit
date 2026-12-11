import * as React from 'react';

import {
  type OptionalResponsiveObject,
  type OptionalResponsiveValue,
  mapResponsiveValue,
} from '../../lib';
import { type ReactNodeNoStrings } from '../@utils/utils';
import { Rect, type DivProps } from '../rect';

export type Direction = 'horizontal' | 'vertical';
export type Wrap = 1 | 0;

const wrapToFlexWrapLookup = {
  1: 'wrap',
  0: 'nowrap',
} as const;

const directionToFlexDirectionLookup = {
  horizontal: 'row',
  vertical: 'column',
} as const;

export const directionToFlexDirection = (
  direction: OptionalResponsiveValue<Direction> | undefined,
) =>
  direction
    ? mapResponsiveValue(
        direction,
        (value) => directionToFlexDirectionLookup[value],
      )
    : undefined;

export const wrapToFlexWrap = (
  wrap: OptionalResponsiveObject<true | false> | undefined,
) => {
  // `false` is a real value (nowrap). It must not fall through as "unset",
  // or a stack would inherit `wrap` from an ancestor.
  if (typeof wrap === 'boolean') {
    return wrapToFlexWrapLookup[wrap ? 1 : 0];
  }

  return wrap
    ? mapResponsiveValue(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        wrap as any,
        // Hack to convert boolean to number since Sprinkles does not support
        // boolean responsive keys
        (value) => wrapToFlexWrapLookup[+value as Wrap],
      )
    : undefined;
};

/** ------------------------------------------- */

export const validStackComponents = [
  'a',
  'article',
  'div',
  'form',
  'header',
  'label',
  'li',
  'main',
  'section',
  'span',
] as const;

export type StackProps = {
  as?: (typeof validStackComponents)[number];
  align?: DivProps['alignItems'];
  children: ReactNodeNoStrings;
  direction?: OptionalResponsiveValue<Direction>;
  flex?: DivProps['flex'];
  justify?: DivProps['justifyContent'];
  space?: DivProps['gap'];
  wrap?: OptionalResponsiveObject<true | false>;
};

export const Stack = ({
  as = 'div',
  align,
  children,
  justify,
  flex,
  direction = 'vertical',
  space = '4px 4px',
  wrap,
}: React.PropsWithChildren<StackProps>) => {
  const flexDirection = directionToFlexDirection(direction);
  const flexWrap = wrapToFlexWrap(wrap);
  return (
    <Rect
      alignItems={align}
      as={as}
      display='flex'
      flex={flex}
      flexDirection={flexDirection}
      flexWrap={flexWrap}
      gap={space}
      justifyContent={justify}>
      {children}
    </Rect>
  );
};
