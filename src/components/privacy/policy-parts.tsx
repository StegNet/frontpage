import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Building blocks shared by the English and Croatian privacy policy.

export const linkClass =
  'font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground';

export function Mail({ to }: { to: string }) {
  return (
    <a href={`mailto:${to}`} className={linkClass}>
      {to}
    </a>
  );
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="text-foreground">{children}</strong>;
}

export function Code({ children }: { children: ReactNode }) {
  return <code className="font-mono">{children}</code>;
}

export function Box({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl p-6 text-sm ring-1 ring-foreground/10">
      {children}
    </div>
  );
}

/** Label/value pairs, e.g. the controller's details. */
export function Facts({
  rows,
}: {
  rows: { label: string; value: ReactNode }[];
}) {
  return (
    <dl className="grid gap-x-6 gap-y-3 rounded-xl p-6 text-sm ring-1 ring-foreground/10 sm:grid-cols-[max-content_1fr]">
      {rows.map(({ label, value }) => (
        <div key={label} className="contents">
          <dt className="font-medium text-foreground">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A plain data table that scrolls sideways on narrow screens. */
export function Table({
  caption,
  head,
  rows,
  minWidth,
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  minWidth?: string;
}) {
  return (
    // Focusable so keyboard users can scroll it; named after its caption.
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="overflow-x-auto rounded-xl ring-1 ring-foreground/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <table className={cn('w-full text-left text-sm', minWidth)}>
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-muted/50 text-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, r) => (
            <tr key={r} className="align-top">
              {row.map((cell, c) =>
                c === 0 ? (
                  <th
                    key={c}
                    scope="row"
                    className="px-4 py-3 font-medium text-foreground"
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={c} className="px-4 py-3">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
