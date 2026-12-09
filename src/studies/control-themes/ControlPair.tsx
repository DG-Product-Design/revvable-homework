import { useEffect, useId, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { Icon } from '../../Icons';
import { ActionButton, TextInput } from '../../home/Shared';
import './control-themes.css';

function TrailLine() {
  return (
    <svg className="ct-trail" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M1 8 C12 9 15 3 24 5 S36 11 43 8 S49 2 56 3 S65 10 71 8 S79 2 87 4 S98 9 105 6 Q110 4 117 5"
        pathLength="1"
      />
      <circle cx="117" cy="5" r="2" />
    </svg>
  );
}

function ArrowCap() {
  return (
    <span aria-hidden="true" className="ct-cap">
      <svg className="ct-dial" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="15.5" pathLength="1" />
      </svg>
      <Icon name="arrow" size={16} />
    </span>
  );
}

export type ControlTheme = 'atlas' | 'gate' | 'instrument';
type AvailabilityStatus = 'idle' | 'checking' | 'complete';

export type ControlPairProps = {
  theme: ControlTheme;
  name: string;
  email: string;
  onEmail: (value: string) => void;
  replay?: () => void;
};

export function ControlPair({ theme, name, email, onEmail, replay }: ControlPairProps) {
  const id = useId();
  const nameId = `${id}-theme`;
  const emailId = `${id}-email`;
  const [status, setStatus] = useState<AvailabilityStatus>('idle');
  useEffect(() => {
    if (status === 'idle') return undefined;
    const checking = status === 'checking';
    const timer = window.setTimeout(
      () => setStatus(checking ? 'complete' : 'idle'),
      checking ? 1900 : 1300,
    );
    return () => window.clearTimeout(timer);
  }, [status]);

  function check(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'checking') return;
    setStatus('checking');
    replay?.();
  }
  const label = { idle: 'Check availability', checking: 'Checking…', complete: 'Preview complete' }[
    status
  ];

  return (
    <form className={`ct-pair ct-${theme}`} aria-labelledby={nameId} onSubmit={check}>
      <h2 id={nameId} className="ct-name">
        {name}
      </h2>
      <div className="ct-field">
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control -- TextInput forwards emailId to its native input. */}
        <label htmlFor={emailId}>Your email</label>
        <div className="ct-well">
          <TextInput
            type="email"
            className="ct-input"
            id={emailId}
            autoComplete="off"
            spellCheck={false}
            placeholder="rider@example.com"
            value={email}
            onChange={(event: ChangeEvent<HTMLInputElement>) => onEmail(event.target.value)}
          />
          {theme === 'atlas' && <TrailLine />}
        </div>
      </div>
      <ActionButton
        type="submit"
        className="ct-action"
        aria-disabled={status === 'checking'}
        data-state={status}
      >
        <span className="ct-face">
          <span className="ct-button-label">{label}</span>
          {theme === 'atlas' && <TrailLine />}
          {theme === 'instrument' && <ArrowCap />}
        </span>
      </ActionButton>
      <span role="status" className="sr-only">
        {status === 'complete' ? `${name} preview complete.` : ''}
      </span>
    </form>
  );
}
