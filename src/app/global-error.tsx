'use client';

import NextError from 'next/error';
import { useEffect } from 'react';
import { captureException } from '@/lib/monitoring';

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    // Only reaches Sentry if the visitor allows monitoring.
    captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        {/* The App Router gives no status code here. With 0, Next's own
            error page shows its general message. */}
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
