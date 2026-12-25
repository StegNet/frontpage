import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { buttonClasses } from '@/components/ui/button';
import { hero } from '@/content/about';
import { emailTemplates } from '@/content/emails';
import { mailto } from '@/lib/mailto';
import { cn } from '@/lib/utils';

const membershipLink = mailto(
  emailTemplates.membership.subject,
  emailTemplates.membership.body,
);

/** The "Become a member" button beside a link to the contact page. */
export function JoinButtons({
  contactLabel,
  className,
}: {
  contactLabel: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mt-8 flex flex-col justify-center gap-3 sm:flex-row',
        className,
      )}
    >
      <a
        href={membershipLink}
        className={cn(buttonClasses({ size: 'lg' }), 'px-4')}
      >
        <Mail aria-hidden data-icon="inline-start" />
        {hero.join}
      </a>
      <Link
        href="/contact"
        className={cn(
          buttonClasses({ variant: 'outline', size: 'lg' }),
          'px-4',
        )}
      >
        {contactLabel}
        <ArrowRight aria-hidden data-icon="inline-end" />
      </Link>
    </div>
  );
}
