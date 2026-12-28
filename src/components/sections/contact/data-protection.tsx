import Link from 'next/link';
import { ArrowRight, LockKeyhole, Send } from 'lucide-react';
import { Section } from '@/components/layout/section';
import { buttonClasses } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CopyButton } from '@/components/ui/copy-button';
import { IconTile } from '@/components/ui/icon-tile';
import { dataProtection } from '@/content/contact';
import { emailTemplates } from '@/content/emails';
import { org } from '@/content/organisation';
import { mailto } from '@/lib/mailto';
import { cn } from '@/lib/utils';

const requestLink = mailto(
  emailTemplates.dataProtection.subject,
  emailTemplates.dataProtection.body,
  org.dpo.email,
);

/** How to reach the Data Protection Officer. */
export function DataProtection() {
  return (
    <Section
      id="data-protection"
      title={dataProtection.title}
      lead={dataProtection.lead}
    >
      <Card className="reveal mx-auto mt-8 max-w-xl overflow-visible">
        <CardHeader>
          <IconTile icon={LockKeyhole} className="mb-3" />
          <CardTitle className="text-lg">{org.dpo.name}</CardTitle>
          <CardDescription>{dataProtection.role}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-1">
            <a
              href={`mailto:${org.dpo.email}`}
              className="truncate text-base font-semibold tracking-tight hover:underline sm:text-lg"
            >
              {org.dpo.email}
            </a>
            <CopyButton value={org.dpo.email} label="data protection email" />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={requestLink}
              className={cn(
                buttonClasses({ variant: 'outline', size: 'lg' }),
                'px-3',
              )}
            >
              <Send aria-hidden data-icon="inline-start" />
              {dataProtection.action}
            </a>
            <Link
              href="/privacy"
              className="inline-flex items-center gap-1 self-start py-1 text-sm link sm:self-auto"
            >
              {dataProtection.policy}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            {dataProtection.byPost}
          </p>
        </CardContent>
      </Card>
    </Section>
  );
}
