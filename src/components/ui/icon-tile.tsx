import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/** A small rounded square with an icon in it. Decorative, so hidden from screen readers. */
export function IconTile({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground ring-1 ring-foreground/10 transition-colors',
        className,
      )}
    >
      <Icon className="size-5" />
    </span>
  );
}
