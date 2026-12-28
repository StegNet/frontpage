import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { CopyButton } from '@/components/ui/copy-button';
import { org } from '@/content/organisation';
import { cn } from '@/lib/utils';

type Row = { label: string; value: string; mono: boolean };

/**
 * The association's registration details as a card of rows, each with a copy
 * button. `showEmail` adds the general email address as a last row.
 */
export function OfficialDetails({
  rows,
  showEmail = false,
  className,
}: {
  rows: readonly Row[];
  showEmail?: boolean;
  className?: string;
}) {
  return (
    // overflow-visible: CopyButton's error message drops below the last row.
    <Card
      className={cn('reveal mx-auto mt-8 overflow-visible py-0', className)}
    >
      <dl className="divide-y divide-border text-sm sm:text-base">
        {rows.map((row) => (
          <DetailRow key={row.label} label={row.label}>
            <span
              className={cn(
                'min-w-0 break-words sm:text-right sm:text-balance sm:text-muted-foreground',
                row.mono && 'font-mono',
              )}
            >
              {row.value}
            </span>
            <CopyButton value={row.value} label={row.label} />
          </DetailRow>
        ))}
        {showEmail && (
          <DetailRow label="Email">
            <a
              href={`mailto:${org.email}`}
              className="min-w-0 truncate py-0.5 link"
            >
              {org.email}
            </a>
            <CopyButton value={org.email} label="email address" />
          </DetailRow>
        )}
      </dl>
    </Card>
  );
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <dt className="shrink-0 text-xs font-medium text-muted-foreground sm:text-sm sm:text-foreground">
        {label}
      </dt>
      <dd className="flex min-w-0 items-center justify-between gap-1 sm:justify-end">
        {children}
      </dd>
    </div>
  );
}
