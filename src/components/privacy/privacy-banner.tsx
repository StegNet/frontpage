'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { X } from 'lucide-react';
import { ChoicesForm } from '@/components/privacy/choices-form';
import { ConsentQuestion } from '@/components/privacy/consent-question';
import { Button } from '@/components/ui/button';
import { banner } from '@/content/privacy/choices';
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

/**
 * Asks for consent on a first visit, and opens again from the footer's
 * "Privacy settings" button so a choice can be changed.
 */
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

  function close() {
    setOpen(false);
    setExpanded(false);
  }

  function choose(choices: PrivacyChoices) {
    if (!saveChoices(choices)) setDismissed(true);
    void applyChoices(choices);
    close();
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
          {banner.title}
        </h2>
        {open && (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={banner.close}
            className="-mt-1 -mr-2"
            onClick={close}
          >
            <X aria-hidden />
          </Button>
        )}
      </div>

      {expanded ? (
        <ChoicesForm initial={stored ?? defaultChoices} onSave={choose} />
      ) : (
        <ConsentQuestion onChoose={choose} onMore={() => setExpanded(true)} />
      )}
    </section>
  );
}
