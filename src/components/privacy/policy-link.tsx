import Link from 'next/link';
import { banner } from '@/content/privacy/choices';

/** The quiet link to the privacy policy inside the banner. */
export function PolicyLink() {
  return (
    <Link
      href="/privacy"
      className="inline-flex min-h-6 items-center text-muted-foreground underline decoration-foreground/30 underline-offset-4 hover:text-foreground"
    >
      {banner.policy}
    </Link>
  );
}
