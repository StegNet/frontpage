import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

const liftOnHover =
  'hover:shadow-md hover:ring-foreground/20 motion-safe:transition-all motion-safe:hover:-translate-y-1';

/**
 * A rounded panel. `size` sets its padding and the gap between its parts;
 * `lift` raises it a little under the pointer.
 */
export function Card({
  className,
  size = 'default',
  lift = false,
  ...props
}: ComponentProps<'div'> & { size?: 'default' | 'sm'; lift?: boolean }) {
  return (
    <div
      // The tests find cards by data-slot. CardTitle reads data-size.
      data-slot="card"
      data-size={size}
      className={cn(
        'group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] data-[size=sm]:[--card-spacing:--spacing(3)]',
        lift && liftOnHover,
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'grid auto-rows-min items-start gap-1 px-(--card-spacing)',
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'text-base leading-snug font-medium group-data-[size=sm]/card:text-sm',
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('px-(--card-spacing)', className)} {...props} />;
}
