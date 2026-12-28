import type { LucideIcon } from 'lucide-react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { IconTile } from '@/components/ui/icon-tile';

/**
 * A card with an icon, a title and a line of text. The icon sits beside the
 * text on phones and above it on wider screens.
 */
export function IconCard({
  icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <Card className="group h-full hover:shadow-md hover:ring-foreground/20 motion-safe:transition-all motion-safe:hover:-translate-y-1">
      <CardHeader className="grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 sm:grid-cols-1 sm:items-start sm:gap-2">
        <IconTile
          icon={icon}
          className="row-span-2 group-hover:bg-foreground group-hover:text-background sm:row-span-1 sm:mb-2"
        />
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription className="col-start-2 sm:col-start-1">
          {text}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
