import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from '@/components/ui/card';
import type { Person } from '@/content/people';

/** A person's roles on one line. Lines wrap between roles before breaking inside one. */
function Roles({
  person,
  separator,
  className,
}: {
  person: Person;
  separator: string;
  className: string;
}) {
  return (
    <p className={className}>
      {person.roles.map((role, i) => (
        <span key={role}>
          {role}
          {i < person.roles.length - 1 && separator}
        </span>
      ))}
    </p>
  );
}

// Two wide cards per row (four narrow ones in a row looked cramped). A lone
// last card is centred, so odd counts stay balanced.
function PeopleCards({ people }: { people: readonly Person[] }) {
  return (
    <ul className="mt-8 flex list-none flex-wrap justify-center gap-4">
      {people.map((person, i) => (
        <li
          key={person.name}
          className="reveal w-full sm:w-[calc(50%_-_0.5rem)]"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <Card className="h-full justify-center hover:shadow-md hover:ring-foreground/20 motion-safe:transition-all motion-safe:hover:-translate-y-1">
            <CardContent className="flex items-center gap-4 sm:gap-5 sm:px-6">
              <Avatar className="size-14 ring-2 ring-glow-warm/30 ring-offset-2 ring-offset-card sm:size-16">
                <AvatarFallback className="bg-gradient-to-br from-glow-warm/15 to-glow-pink/15 text-lg font-medium text-foreground">
                  {person.initials}
                </AvatarFallback>
              </Avatar>
              <div className="grid min-w-0 gap-0.5">
                <CardTitle className="text-base sm:text-lg">
                  {person.name}
                </CardTitle>
                <Roles
                  person={person}
                  separator=" ·"
                  className="flex flex-wrap gap-x-1 text-sm font-medium"
                />
                <CardDescription>{person.title}</CardDescription>
              </div>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}

function PeopleRows({ people }: { people: readonly Person[] }) {
  return (
    <ul className="mt-3 flex list-none flex-col gap-3">
      {people.map((person) => (
        <li key={person.name} className="flex items-center gap-3">
          <Avatar className="size-10">
            <AvatarFallback className="text-sm font-medium">
              {person.initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-sm font-medium">{person.name}</p>
            <Roles
              person={person}
              separator=","
              className="flex flex-wrap gap-x-1 text-xs"
            />
            <p className="text-xs text-muted-foreground">{person.title}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * A list of people: large cards on the about page, compact rows on the home
 * page.
 */
export function PeopleList({
  people,
  variant = 'cards',
}: {
  people: readonly Person[];
  variant?: 'cards' | 'rows';
}) {
  return variant === 'rows' ? (
    <PeopleRows people={people} />
  ) : (
    <PeopleCards people={people} />
  );
}
