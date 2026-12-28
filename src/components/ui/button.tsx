import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const base =
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

const variants = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/80',
  outline:
    'border-border bg-background hover:bg-muted hover:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50',
  ghost: 'hover:bg-muted hover:text-foreground dark:hover:bg-muted/50',
};

// An icon marked data-icon="inline-start" or "inline-end" sits closer to the
// edge than text does.
const sizes = {
  default:
    'h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
  lg: 'h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
  icon: 'size-8',
  'icon-sm': 'size-7 rounded-[min(var(--radius-md),12px)]',
};

type ButtonLook = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

/** The button look as class names, for links that should look like buttons. */
export function buttonClasses({
  variant = 'default',
  size = 'default',
}: ButtonLook = {}) {
  return cn(base, variants[variant], sizes[size]);
}

export function Button({
  className,
  variant,
  size,
  type = 'button',
  ...props
}: ComponentProps<'button'> & ButtonLook) {
  return (
    <button
      type={type}
      className={cn(buttonClasses({ variant, size }), className)}
      {...props}
    />
  );
}
