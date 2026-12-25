import { Section } from '@/components/layout/section';
import { LinkCard } from '@/components/ui/link-card';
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
            <LinkCard
              href={mailto(topic.subject, topic.body)}
              icon={topic.icon}
              title={topic.title}
              text={topic.description}
            />
          </li>
        ))}
      </ul>

      <p className="reveal mt-6 text-center text-sm text-muted-foreground">
        {topicsSection.noEmailApp}
      </p>
    </Section>
  );
}
