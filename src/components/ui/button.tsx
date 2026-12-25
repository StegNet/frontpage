import { clsx } from 'clsx';
import type { ComponentProps } from 'react';

// Client components use the button, so this file joins class names itself.
// cn() would send tailwind-merge, about 9 kB, to every visitor. That only
// works while no two of the lists below set the same property: the border
// colour is in `variants` and the corner radius in `sizes` for that reason.
const base =
  "group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

const variants = {
  default:
    'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
  outline:
    'border-border bg-background hover:bg-muted hover:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50',
  ghost:
    'border-transparent hover:bg-muted hover:text-foreground dark:hover:bg-muted/50',
};

// An icon marked data-icon="inline-start" or "inline-end" sits closer to the
// edge than text does.
const withText =
  'gap-1.5 rounded-lg px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2';

const sizes = {
  default: `h-8 ${withText}`,
  lg: `h-9 ${withText}`,
  icon: 'size-8 rounded-lg',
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
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

/**
 * `className` is added to the look, not merged into it. To replace part of
 * the look, as the wider link buttons do, use `cn(buttonClasses(...), ...)`
 * in a server component.
 */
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
      className={clsx(buttonClasses({ variant, size }), className)}
      {...props}
    />
  );
}
