import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { IconTile } from '@/components/ui/icon-tile';
import { AboutSection } from '@/components/sections/about/about-section';
import { mission, steps } from '@/content/about';

export function Mission() {
  return (
    <AboutSection id="mission" eyebrow={mission.eyebrow} title={mission.title}>
      <blockquote className="reveal relative mx-auto mt-8 max-w-3xl rounded-2xl bg-card px-6 py-8 text-center ring-1 ring-foreground/10 sm:px-10 sm:py-10">
        <span
          aria-hidden
          className="absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-glow-warm/60 to-transparent"
        />
        <p className="text-xl leading-snug font-medium tracking-tight text-balance sm:text-2xl">
          {mission.statement}
        </p>
      </blockquote>

      <h3 className="reveal mt-14 text-center text-lg font-semibold tracking-tight">
        {mission.stepsTitle}
      </h3>
      <ol className="mt-6 grid list-none gap-4 md:grid-cols-3">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="reveal"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <Card className="group h-full hover:shadow-md hover:ring-foreground/20 motion-safe:transition-all motion-safe:hover:-translate-y-1 md:items-center md:text-center">
              <CardHeader className="grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 md:w-full md:grid-cols-1 md:justify-items-center md:gap-2">
                <IconTile
                  icon={step.icon}
                  className="row-span-2 size-11 bg-background group-hover:bg-foreground group-hover:text-background md:row-span-1 md:mb-1"
                />
                <CardTitle className="text-base">
                  <span
                    aria-hidden
                    className="mr-1.5 font-mono text-xs text-muted-foreground"
                  >
                    0{i + 1}
                  </span>
                  {step.title}
                </CardTitle>
                <CardDescription className="col-start-2 md:col-start-1 md:max-w-64 md:text-balance">
                  {step.text}
                </CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ol>
    </AboutSection>
  );
}
