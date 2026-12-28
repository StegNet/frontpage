'use client';

import { useId, useState } from 'react';
import { PolicyLink } from '@/components/privacy/policy-link';
import { Button } from '@/components/ui/button';
import { banner, choices } from '@/content/privacy/choices';
import type { PrivacyChoices } from '@/lib/privacy-choices';

/** The banner's long form: one checkbox per purpose. */
export function ChoicesForm({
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
        // Replay needs monitoring, so it can't be saved as on without it.
        onSave({ monitoring, replay: monitoring && replay });
      }}
    >
      <ul className="list-none space-y-3">
        <Choice {...choices.necessary} checked disabled />
        <Choice
          {...choices.monitoring}
          checked={monitoring}
          onChange={setMonitoring}
        />
        <Choice
          label={choices.replay.label}
          description={
            monitoring
              ? choices.replay.description
              : choices.replay.needsMonitoring
          }
          checked={monitoring && replay}
          disabled={!monitoring}
          onChange={setReplay}
        />
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button type="submit">{banner.save}</Button>
        <PolicyLink />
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
