import { PolicyLink } from '@/components/privacy/policy-link';
import { Button } from '@/components/ui/button';
import { banner } from '@/content/privacy/choices';
import type { PrivacyChoices } from '@/lib/privacy-choices';

/** The banner's short form: one question with a yes and a no of equal weight. */
export function ConsentQuestion({
  onChoose,
  onMore,
}: {
  onChoose: (choices: PrivacyChoices) => void;
  /** Opens the full list of choices. */
  onMore: () => void;
}) {
  return (
    <>
      <p className="mt-2 text-muted-foreground">{banner.question}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button
          variant="outline"
          onClick={() => onChoose({ monitoring: true, replay: true })}
        >
          {banner.allowAll}
        </Button>
        <Button
          variant="outline"
          onClick={() => onChoose({ monitoring: false, replay: false })}
        >
          {banner.rejectAll}
        </Button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
        <button
          type="button"
          onClick={onMore}
          className="inline-flex min-h-6 items-center link"
        >
          {banner.more}
        </button>
        <PolicyLink />
      </div>
    </>
  );
}
