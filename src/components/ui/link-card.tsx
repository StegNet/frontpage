import { ArrowUpRight, type LucideIcon } from 'lucide-react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { IconTile } from '@/components/ui/icon-tile';

/** A card that is one link: an icon, a title, a line of text and an arrow. */
export function LinkCard({
  href,
  icon,
  title,
  text,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <a
      href={href}
      className="group block h-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Card className="h-full group-hover:shadow-md group-hover:ring-foreground/20 motion-safe:transition-all motion-safe:group-hover:-translate-y-0.5">
        <CardHeader className="grid-cols-[auto_1fr_auto] items-start gap-x-4">
          <IconTile
            icon={icon}
            className="row-span-2 group-hover:bg-foreground group-hover:text-background"
          />
          <CardTitle className="text-base">{title}</CardTitle>
          <ArrowUpRight
            aria-hidden
            className="size-4 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />
          <CardDescription className="col-start-2 col-span-2">
            {text}
          </CardDescription>
        </CardHeader>
      </Card>
    </a>
  );
}
