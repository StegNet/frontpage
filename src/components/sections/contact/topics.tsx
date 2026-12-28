import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/layout/section';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { IconTile } from '@/components/ui/icon-tile';
import { topics, topicsSection } from '@/content/contact';
import { mailto } from '@/lib/mailto';

/** A card per topic. Each one opens a ready-made email. */
export function Topics() {
  return (
    <Section id="topics" title={topicsSection.title} lead={topicsSection.lead}>
      <ul className="mt-8 grid list-none gap-4 sm:grid-cols-2">
        {topics.map((topic, i) => (
          <li
            key={topic.title}
            className="reveal"
            // The right-hand card of each pair comes in a moment later.
            style={{ animationDelay: `${(i % 2) * 100}ms` }}
          >
            <a
              href={mailto(topic.subject, topic.body)}
              className="group block h-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Card className="h-full group-hover:shadow-md group-hover:ring-foreground/20 motion-safe:transition-all motion-safe:group-hover:-translate-y-0.5">
                <CardHeader className="grid-cols-[auto_1fr_auto] items-start gap-x-4">
                  <IconTile
                    icon={topic.icon}
                    className="row-span-2 group-hover:bg-foreground group-hover:text-background"
                  />
                  <CardTitle className="text-base">{topic.title}</CardTitle>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />
                  <CardDescription className="col-start-2 col-span-2">
                    {topic.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </a>
          </li>
        ))}
      </ul>

      <p className="reveal mt-6 text-center text-sm text-muted-foreground">
        {topicsSection.noEmailApp}
      </p>
    </Section>
  );
}
