import React, { forwardRef } from 'react';
import clsx from 'clsx';
import { link } from './passlink.css';
import type {
  LinkColorProps,
  LinkFontProps,
  LinkSizeProps,
  LinkWeightProps,
  //..
  LinkVariantProps,
} from './passlink.css';

interface LinkElementProps {
  children?: React.ReactNode;
  /**
   *
   *
   */
  href: string;
  target?: '_self' | '_blank' | '_parent' | '_top' | string;
  /**
   *
   * the size of the link.
   * -- font-size.
   */
  className?: string;
  size?: LinkSizeProps;
  variant?: LinkColorProps;
  font?: LinkFontProps;
  weight?: LinkWeightProps;
}

export type PassLinkProps = LinkElementProps &
  LinkVariantProps &
  React.HTMLAttributes<HTMLAnchorElement>;

/** New-tab links need `noopener` so the opened page cannot reach `window.opener`. */
function linkRel(target: string | undefined, rel?: string) {
  if (target !== '_blank') return rel;
  const tokens = new Set((rel ?? '').split(/\s+/).filter(Boolean));
  tokens.add('noopener');
  tokens.add('noreferrer');
  return Array.from(tokens).join(' ');
}

export const PassLink = forwardRef<HTMLAnchorElement, PassLinkProps>(
  (
    {
      children,
      className,
      href = '#',
      variant = 'inherit',
      target = '_self',
      size = 'sm',
      font = 'system',
      weight = 'normal',
      rel,
      ...rest
    },
    forwardedRef,
  ) => {
    return (
      <a
        {...rest}
        ref={forwardedRef}
        href={href}
        target={target}
        rel={linkRel(target, rel)}
        className={clsx(link({ size, variant, font, weight }), className)}>
        {children}
      </a>
    );
  },
);

PassLink.displayName = 'PassLink';
