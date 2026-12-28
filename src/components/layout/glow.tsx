import { cn } from '@/lib/utils';

/**
 * The soft amber and pink light behind a page. It is centred on the point
 * given by `className`, which also sets its size, and needs a `relative`
 * parent that clips sideways overflow.
 */
export function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'animate-glow pointer-events-none absolute -z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-glow-warm/20 via-glow-pink/10 to-transparent blur-3xl',
        className,
      )}
    />
  );
}
