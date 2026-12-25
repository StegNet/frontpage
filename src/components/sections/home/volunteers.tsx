import Link from 'next/link';
import { PeopleList } from '@/components/sections/people-list';
import { volunteers } from '@/content/home';
import { leadership, team, type Person } from '@/content/people';
import { HomeSection } from './home-section';

// Representatives and the wider team are listed apart, like on the about page.
function PeopleGroup({
  id,
  title,
  people,
}: {
  id: string;
  title: string;
  people: readonly Person[];
}) {
  return (
    <section aria-labelledby={id} className="mt-6">
      <h3 id={id} className="text-sm font-medium text-muted-foreground">
        {title}
      </h3>
      <PeopleList people={people} variant="rows" />
    </section>
  );
}

export function Volunteers() {
  return (
    // No line above: the two-column wrapper on the page draws it.
    <HomeSection
      id="people-title"
      title={volunteers.title}
      className="border-t-0"
    >
      <p className="mt-2 text-muted-foreground">{volunteers.lead}</p>
      <PeopleGroup
        id="leadership"
        title={volunteers.leadership}
        people={leadership}
      />
      <PeopleGroup id="team" title={volunteers.team} people={team} />
      <Link href="/about#leadership" className="link mt-6 inline-block text-sm">
        {volunteers.more}
      </Link>
    </HomeSection>
  );
}
