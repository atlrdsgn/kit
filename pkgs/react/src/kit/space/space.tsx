import React, { forwardRef } from 'react';
import clsx from 'clsx';
import { space as createSpace, type SpaceSizeProps } from './space.css';

interface SpaceProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  size?: SpaceSizeProps;
}

export const Space = forwardRef<HTMLDivElement, SpaceProps>(
  ({ size = 'sm', className, ...props }, forwardedRef) => {
    const spaceClassName = createSpace({ size });

    return (
      <div
        {...props}
        ref={forwardedRef}
        className={clsx(spaceClassName, className)}
      />
    );
  },
);

Space.displayName = 'Space';

export type { SpaceProps };
