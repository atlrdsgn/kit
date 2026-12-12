import React from 'react';
import clsx from 'clsx';
import * as css from './flex.css';

import type {
  FlexDirectionProps,
  FlexAlignProps,
  FlexJustifyProps,
  FlexGapProps,
  // ..
  FlexVariantProps,
} from './flex.css';

interface BASE_FLEX_PROPS {
  children?: React.ReactNode;
  className?: string;

  direction?: FlexDirectionProps;
  align?: FlexAlignProps;
  justify?: FlexJustifyProps;
  gap?: FlexGapProps;
}

type FlexAttributeProps = BASE_FLEX_PROPS &
  React.HTMLAttributes<HTMLDivElement>;
export type FlexProps = FlexAttributeProps & FlexVariantProps;
export const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  (
    {
      children,
      direction = 'row',
      align = 'center',
      justify = 'center',
      gap = 'sm',
      className,
      ...props
    },
    forwardedRef,
  ) => {
    return (
      <div
        {...props}
        ref={forwardedRef}
        className={clsx(
          css.flex({ direction, align, justify, gap }),
          className,
        )}>
        {children}
      </div>
    );
  },
);

Flex.displayName = 'Flex';
