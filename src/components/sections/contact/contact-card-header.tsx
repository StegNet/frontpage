import type { LucideIcon } from 'lucide-react';
import { CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { IconTile } from '@/components/ui/icon-tile';

/** The top of a contact card: an icon, a title and a line under it. */
export function ContactCardHeader({
  icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <CardHeader>
      <IconTile icon={icon} className="mb-3" />
      <CardTitle className="text-lg">{title}</CardTitle>
      <CardDescription>{text}</CardDescription>
    </CardHeader>
  );
}
