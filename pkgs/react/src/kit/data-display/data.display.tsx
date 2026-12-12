import React from 'react';
import * as LABL from '@radix-ui/react-label';
import { clsx } from 'clsx';
import * as CSS from './data.display.css';
import { Stack } from '../stack';

type DataLabelProps = React.HTMLAttributes<HTMLLabelElement> & {
  htmlFor: string;
  label?: React.ReactNode;
} & React.ComponentPropsWithRef<typeof LABL.Root>;
export type InputLabelProps = DataLabelProps;
const DataLabelComponent = React.forwardRef<
  React.ElementRef<typeof LABL.Root>,
  InputLabelProps
>(({ className, children, label, htmlFor, ...props }, forwardedRef) => {
  return (
    <LABL.Root
      {...props}
      ref={forwardedRef}
      htmlFor={htmlFor}
      className={clsx(CSS.dataLabel, className)}>
      {label !== undefined && <span>{label}</span>}
      {children}
    </LABL.Root>
  );
});

DataLabelComponent.displayName = 'DataLabel';

/** ------------- Root ------------ */

export type DataDisplayProps = {
  label: React.ReactNode;
  meta?: React.ReactNode;
  value: React.ReactNode;
  className?: string;
};

export const DataDisplay = ({
  className,
  label,
  meta,
  value,
}: DataDisplayProps) => {
  const valueId = React.useId();
  return (
    <Stack
      direction='vertical'
      align='flex-start'>
      <DataLabelComponent htmlFor={valueId}>{label}</DataLabelComponent>
      <h3
        id={valueId}
        className={clsx(CSS.dataValue, className)}>
        {value}
      </h3>
      {meta && <p>{meta}</p>}
    </Stack>
  );
};

DataDisplay.displayName = 'DataDisplay';

/**
 *
 * Example:
 */

/*

<DataDisplay
  label={'Label'}
  value={'Value'}
  meta={'Meta'}
/>


*/
