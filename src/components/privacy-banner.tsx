'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { applyChoices } from '@/lib/monitoring';
import {
  defaultChoices,
  onOpenPrivacySettings,
  parseChoices,
  readRawChoices,
  saveChoices,
  subscribeChoices,
  type PrivacyChoices,
} from '@/lib/privacy-choices';

// On the server nothing is known yet, so nothing renders until hydration.
const UNKNOWN = '__unknown__';

export function PrivacyBanner() {
  const raw = useSyncExternalStore(
    subscribeChoices,
    readRawChoices,
    () => UNKNOWN,
  );
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  // Hides the banner for this visit when the browser won't store the choice.
  const [dismissed, setDismissed] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const titleId = useId();

  useEffect(
    () =>
      onOpenPrivacySettings(() => {
        setOpen(true);
        setExpanded(true);
        setDismissed(false);
      }),
    [],
  );

  // Move focus to the panel when it's opened from the footer.
  useEffect(() => {
    if (open) panel.current?.focus();
  }, [open]);

  if (raw === UNKNOWN) return null;
  const stored = parseChoices(raw);
  const undecided = stored === null && !dismissed;
  if (!undecided && !open) return null;

  function choose(choices: PrivacyChoices) {
    if (!saveChoices(choices)) setDismissed(true);
    void applyChoices(choices);
    setOpen(false);
    setExpanded(false);
  }

  return (
    <section
      ref={panel}
      aria-labelledby={titleId}
      tabIndex={-1}
      className="fixed inset-x-4 bottom-4 z-50 max-h-[calc(100svh-2rem)] overflow-y-auto rounded-2xl bg-card p-5 text-sm shadow-lg ring-1 ring-foreground/10 outline-none sm:right-4 sm:left-auto sm:w-full sm:max-w-md"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id={titleId} className="text-base font-semibold tracking-tight">
          Privacy choices
        </h2>
        {open && (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Close privacy choices"
            className="-mt-1 -mr-2"
            onClick={() => {
              setOpen(false);
              setExpanded(false);
            }}
          >
            <X aria-hidden />
          </Button>
        )}
      </div>

      {expanded ? (
        <ChoicesForm initial={stored ?? defaultChoices} onSave={choose} />
      ) : (
        <>
          <p className="mt-2 text-muted-foreground">
            May we record replays of your visit to help us fix bugs? We would
            see clicks, scrolls and page changes, with all text masked and
            images blocked. Nothing is recorded unless you agree.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={() => choose({ monitoring: true, replay: true })}
            >
              Allow replays
            </Button>
            <Button
              variant="outline"
              onClick={() => choose({ ...defaultChoices, replay: false })}
            >
              No thanks
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex min-h-6 items-center font-medium underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
            >
              More choices
            </button>
            <Link
              href="/privacy"
              className="inline-flex min-h-6 items-center text-muted-foreground underline decoration-foreground/30 underline-offset-4 hover:text-foreground"
            >
              Privacy policy
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

function ChoicesForm({
  initial,
  onSave,
}: {
  initial: PrivacyChoices;
  onSave: (choices: PrivacyChoices) => void;
}) {
  const [monitoring, setMonitoring] = useState(initial.monitoring);
  const [replay, setReplay] = useState(initial.replay);

  return (
    <form
      className="mt-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ monitoring, replay: monitoring && replay });
      }}
    >
      <ul className="list-none space-y-3">
        <Choice
          label="Strictly necessary"
          description="Security, your light or dark theme, and these choices. Always on."
          checked
          disabled
        />
        <Choice
          label="Error and performance monitoring"
          description="Sends a report to Sentry when a page breaks or loads slowly. On unless you switch it off."
          checked={monitoring}
          onChange={setMonitoring}
        />
        <Choice
          label="Session replay"
          description={
            monitoring
              ? 'Records clicks, scrolls and page changes, with all text masked and images blocked. Only with your consent.'
              : 'Needs error and performance monitoring, which is switched off.'
          }
          checked={monitoring && replay}
          disabled={!monitoring}
          onChange={setReplay}
        />
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button type="submit">Save choices</Button>
        <Link
          href="/privacy"
          className="inline-flex min-h-6 items-center text-muted-foreground underline decoration-foreground/30 underline-offset-4 hover:text-foreground"
        >
          Privacy policy
        </Link>
      </div>
    </form>
  );
}

function Choice({
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}) {
  const id = useId();
  return (
    <li className="flex gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
        aria-describedby={`${id}-description`}
        className="mt-0.5 size-4 shrink-0 accent-foreground disabled:opacity-60"
      />
      <div>
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <p id={`${id}-description`} className="text-muted-foreground">
          {description}
        </p>
      </div>
    </li>
  );
}
