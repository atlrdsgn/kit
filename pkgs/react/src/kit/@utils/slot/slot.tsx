import React from 'react';
import clsx from 'clsx';
import * as SLOT from '@radix-ui/react-slot';
import { type DivProps } from '../../rect';

export type SlotProps = React.ComponentProps<typeof SLOT.Root> &
  DivProps &
  React.ComponentProps<'div'> & {
    children?: React.ReactNode;
    className?: string;
  };

export const Slot = React.forwardRef<
  React.ElementRef<typeof SLOT.Root>,
  SlotProps
>(({ children, className, ...rest }, forwardedRef) => (
  <SLOT.Root
    {...rest}
    ref={forwardedRef}
    className={clsx('atlr_slot', className)}>
    {children}
  </SLOT.Root>
));

Slot.displayName = 'Slot';
