import React, { useEffect, useRef } from 'react';
import * as LABL from '@radix-ui/react-label';
import { clsx } from 'clsx';
import { input, inputLabel, inputFlex, inputTypeNumber } from './input.css';
import type { InputProps } from './input.types';

const InputBase: React.FC<InputProps> = ({
  className,
  autoFocus = false,
  autoComplete = 'off',
  autoCorrect = 'off',
  autoCapitalize = 'off',
  spellCheck = false,
  required = false,
  disabled = false,
  placeholder,
  inputMode = 'text',
  value,
  type = 'text',
  onChange = () => {},
  variant = 'carbon',
  inputSize = 'sm',
  ...rest
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const isNumber = type === 'number';

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  return (
    <input
      {...rest}
      ref={inputRef}
      type={type}
      className={clsx(
        input({ inputSize, variant }),
        isNumber && inputTypeNumber,
        className,
      )}
      autoComplete={autoComplete}
      autoCorrect={autoCorrect}
      autoCapitalize={autoCapitalize}
      spellCheck={spellCheck}
      required={required}
      disabled={disabled}
      placeholder={placeholder}
      inputMode={isNumber ? 'numeric' : inputMode}
      pattern={isNumber ? '[0-9]*' : rest.pattern}
      value={value}
      onChange={onChange}
    />
  );
};

/** ---------------- label ---------------------- */

type InputLabelPrmitiveProps = React.HTMLAttributes<HTMLLabelElement> &
  React.ComponentPropsWithRef<typeof LABL.Root>;
export type InputLabelProps = InputLabelPrmitiveProps;
const InputLabel = React.forwardRef<
  React.ElementRef<typeof LABL.Root>,
  InputLabelProps
>(({ className, htmlFor, ...props }, forwardedRef) => {
  return (
    <LABL.Root
      {...props}
      ref={forwardedRef}
      htmlFor={htmlFor}
      className={clsx(inputLabel, className)}>
      {props.children}
    </LABL.Root>
  );
});

/** ---------------- flexbox ---------------------- */

type FlexProps = React.HTMLAttributes<HTMLDivElement> & {
  children?: React.ReactNode;
  className?: string;
};

const InputWrapper: React.FC<FlexProps> = ({
  children,
  className,
  ...rest
}) => {
  return (
    <div
      {...rest}
      className={clsx(inputFlex, className)}>
      {children}
    </div>
  );
};

/** ---------------- export input ---------------------- */

export const Input: React.FC<InputProps> & {
  Wrapper: typeof InputWrapper;
  Label: typeof InputLabel;
} = (props) => {
  return <InputBase {...props} />;
};

Input.Wrapper = InputWrapper;
Input.Label = InputLabel;

Input.displayName = 'Input';

Input.Wrapper.displayName = 'Input.Wrapper';
InputWrapper.displayName = 'Input.Wrapper';

Input.Label.displayName = 'Input.Label';
InputLabel.displayName = 'InputLabel';

export type InputElement = keyof typeof Input;
export type { InputProps };
