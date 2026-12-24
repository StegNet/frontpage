import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

/** The top of a page: a small label, the page title, then whatever follows. */
export function PageHero({
  badge,
  title,
  className,
  children,
}: {
  badge: string;
  title: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <header className={cn('flex flex-col items-center text-center', className)}>
      <Badge className="enter mb-6 text-muted-foreground">{badge}</Badge>
      <h1 className="enter enter-delay-75 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </h1>
      {children}
    </header>
  );
}
