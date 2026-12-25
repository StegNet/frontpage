import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { IconTile } from '@/components/ui/icon-tile';
import { AboutSection } from '@/components/sections/about/about-section';
import { audience, audiences } from '@/content/about';

export function Audience() {
  return (
    <AboutSection id="audience" {...audience}>
      <ul className="mt-8 grid list-none gap-4 sm:grid-cols-3">
        {audiences.map((item, i) => (
          <li
            key={item.title}
            className="reveal"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <Card className="group h-full hover:shadow-md hover:ring-foreground/20 motion-safe:transition-all motion-safe:hover:-translate-y-1">
              <CardHeader className="grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 sm:grid-cols-1 sm:items-start sm:gap-2">
                <IconTile
                  icon={item.icon}
                  className="row-span-2 group-hover:bg-foreground group-hover:text-background sm:row-span-1 sm:mb-2"
                />
                <CardTitle className="text-base">{item.title}</CardTitle>
                <CardDescription className="col-start-2 sm:col-start-1">
                  {item.text}
                </CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ul>
    </AboutSection>
  );
}
