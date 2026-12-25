import { ExternalLink, Mail, MapPin, Send } from 'lucide-react';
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
import { channels } from '@/content/contact';
import { formattedAddress, org } from '@/content/organisation';
import { cn } from '@/lib/utils';

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(formattedAddress)}`;

/** The two main ways to reach the association: email and the office address. */
export function Channels() {
  const { email, office } = channels;
  return (
    <section
      aria-label={channels.label}
      className="mt-12 grid w-full max-w-4xl gap-4 md:grid-cols-5"
    >
      <Card className="md:col-span-3 enter" style={{ animationDelay: '250ms' }}>
        <CardHeader>
          <IconTile icon={Mail} className="mb-3" />
          <CardTitle className="text-lg">{email.title}</CardTitle>
          <CardDescription>{email.lead}</CardDescription>
        </CardHeader>
        <CardContent className="mt-auto space-y-4">
          <div className="flex items-center gap-1">
            <a
              href={`mailto:${org.email}`}
              className="truncate text-xl font-semibold tracking-tight hover:underline sm:text-2xl"
            >
              {org.email}
            </a>
            <CopyButton value={org.email} label="email address" />
          </div>
          <a
            href={`mailto:${org.email}`}
            className={cn(buttonClasses({ size: 'lg' }), 'px-3')}
          >
            <Send aria-hidden data-icon="inline-start" />
            {email.action}
          </a>
        </CardContent>
      </Card>

      <Card className="md:col-span-2 enter" style={{ animationDelay: '350ms' }}>
        <CardHeader>
          <IconTile icon={MapPin} className="mb-3" />
          <CardTitle className="text-lg">{office.title}</CardTitle>
          <CardDescription>{office.lead}</CardDescription>
        </CardHeader>
        <CardContent className="mt-auto space-y-4">
          <div className="flex items-start justify-between gap-2">
            <address className="text-base not-italic">
              {org.address.street}
              <br />
              {org.address.postalCode} {org.address.city}, {org.address.region}
              <br />
              {org.address.country}
            </address>
            <CopyButton value={formattedAddress} label="address" />
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonClasses({ variant: 'outline', size: 'lg' }),
              'px-3',
            )}
          >
            <ExternalLink aria-hidden data-icon="inline-start" />
            {office.action}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </CardContent>
      </Card>
    </section>
  );
}
