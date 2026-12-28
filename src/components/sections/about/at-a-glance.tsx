import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { IconTile } from '@/components/ui/icon-tile';
import { facts } from '@/content/about';

export function AtAGlance() {
  return (
    <section aria-label="At a glance" className="mt-14 w-full max-w-4xl">
      <ul className="grid list-none grid-cols-2 gap-3 lg:grid-cols-4">
        {facts.map((fact, i) => (
          <li
            key={fact.title}
            className="enter"
            // The cards come in one after another, after the hero above them.
            style={{ animationDelay: `${350 + i * 75}ms` }}
          >
            <Card size="sm" className="h-full">
              <CardHeader className="gap-1">
                <IconTile icon={fact.icon} className="mb-2 size-9" />
                <CardTitle>{fact.title}</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  {fact.text}
                </CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
