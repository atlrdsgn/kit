import React from 'react';
import * as CSS from './heading.css';
import { clsx } from 'clsx';

import type {
  HeadingVariantProps,
  //..
  HeadingFontFamily,
  HeadingSize,
  HeadingWeight,
  HeadingAlignment,
} from './heading.css';

const HEADING_TAG: Record<
  HeadingSize,
  'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
> = {
  display: 'h1',
  H1: 'h1',
  H2: 'h2',
  H3: 'h3',
  H4: 'h4',
  H5: 'h5',
  H6: 'h6',
};

interface BASE_HEADING_PROPS {
  className?: string;

  font?: HeadingFontFamily;
  size?: HeadingSize;
  weight?: HeadingWeight;
  align?: HeadingAlignment;
}

type HeadingPrimitiveProps = BASE_HEADING_PROPS &
  HeadingVariantProps &
  React.HTMLAttributes<HTMLHeadingElement>;

export type HeadingProps = HeadingPrimitiveProps;
export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      className,
      font = 'system',
      size = 'H1',
      weight = 'semibold',
      align = 'left',
      ...rest
    },
    // ..
    ref,
  ) => {
    const Tag = HEADING_TAG[size ?? 'H1'];
    return (
      <Tag
        {...rest}
        ref={ref}
        className={clsx(CSS.heading({ font, size, weight, align }), className)}
      />
    );
  },
);

Heading.displayName = 'Heading';
