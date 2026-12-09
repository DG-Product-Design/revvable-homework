import { useEffect, useId, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { Icon } from '../../components/Icons';
import { ActionButton, TextInput } from '../../home/Shared';
import { cn } from '../../lib/cn';

function TrailLine({ hoverable = true }: { hoverable?: boolean }) {
  return (
    <svg
      className="pointer-events-none absolute bottom-px left-0 h-2.75 w-full overflow-visible text-[#aa4428]"
      viewBox="0 0 120 12"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M1 8 C12 9 15 3 24 5 S36 11 43 8 S49 2 56 3 S65 10 71 8 S79 2 87 4 S98 9 105 6 Q110 4 117 5"
        className={cn(
          'fill-none stroke-current stroke-1.8 [stroke-linecap:round] [stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-340 ease-out motion-reduce:transition-none',
          hoverable && 'group-hover/action:[stroke-dashoffset:0]',
        )}
        pathLength="1"
      />
      <circle
        className={cn(
          'fill-current opacity-0 transition-opacity delay-0 duration-0 motion-reduce:delay-0',
          hoverable &&
            'group-hover/action:opacity-100 group-hover/action:delay-340 motion-reduce:group-hover/action:delay-0',
        )}
        cx="117"
        cy="5"
        r="2"
      />
    </svg>
  );
}

function ArrowCap() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-grid size-8 flex-none place-items-center rounded-full bg-[#222a29] text-[#ffc374] group-active/action:scale-90"
    >
      <svg
        className="absolute inset-0 size-full -rotate-90 fill-none stroke-[#ffc374] stroke-2 opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-300 ease-[ease] group-hover/action:opacity-100 group-hover/action:[stroke-dashoffset:0] motion-reduce:transition-none"
        viewBox="0 0 36 36"
      >
        <circle cx="18" cy="18" r="15.5" pathLength="1" />
      </svg>
      <Icon name="arrow" size={16} />
    </span>
  );
}

export type ControlTheme = 'atlas' | 'gate' | 'instrument';
const themeStyles = {
  atlas: {
    panel: 'bg-[#f2edde] text-[#253b2c] [--control-focus:#aa4428]',
    heading:
      'font-spectral text-[clamp(1.8rem,3.8vw,3.85rem)] leading-none font-normal tracking-[-.075em]',
    label: 'font-plex text-[0.76rem] font-semibold',
    well: '',
    input:
      'rounded-none border-0 border-b border-[#758073] bg-transparent ps-0 pe-[2.2rem] font-spectral text-[1.13rem] font-normal',
    button: 'w-auto bg-transparent',
    face: 'pt-[0.15rem] pe-[0.7rem] pb-[0.6rem] font-spectral text-[1.39rem] font-normal group-active/action:translate-y-0.5',
  },
  gate: {
    panel: 'bg-[#e5e6de] text-[#1c201e] [--control-focus:#173dc1]',
    heading:
      'font-barlow text-[clamp(1.8rem,4.1vw,4rem)] leading-[.94] font-extrabold tracking-[-.025em] uppercase italic',
    label: 'text-[0.8rem] font-[750]',
    well: 'after:pointer-events-none after:absolute after:inset-y-[5px] after:left-1 after:w-[5px] after:scale-y-[.28] after:bg-[#ecc519] after:transition-transform after:duration-[130ms] after:ease-out focus-within:after:scale-y-100 motion-reduce:after:transition-none',
    input: 'rounded-none border-2 border-[#1d211d] bg-[#fafbf5] ps-[1.1rem] pe-[0.8rem]',
    button: 'w-full rounded-px bg-[#1c201e]',
    face: '-translate-x-[3px] -translate-y-[3px] border-2 border-[#1c201e] bg-[#ffdc35] font-barlow text-[1.28rem] leading-[0.94] font-extrabold tracking-[-.025em] uppercase italic transition-transform duration-[140ms] ease-[cubic-bezier(.2,.75,.2,1)] group-focus-visible/action:-translate-x-[5px] group-focus-visible/action:-translate-y-[5px] group-active/action:translate-x-0 group-active/action:translate-y-0 motion-reduce:transition-none',
  },
  instrument: {
    panel: 'bg-[#252c2c] text-[#f4f7f3] [--control-focus:#ffcb76]',
    heading:
      'font-display text-[clamp(1.5rem,3.4vw,3.4rem)] leading-[.99] font-bold tracking-[-.05em]',
    label: 'text-[0.8rem] font-semibold text-[#e8bd7c]',
    well: 'after:pointer-events-none after:absolute after:top-1/2 after:left-1.5 after:h-[15px] after:w-0.5 after:-translate-y-1/2 after:scale-y-[.28] after:bg-[#ffbe5d] after:transition-transform after:duration-[120ms] after:ease-[ease] focus-within:after:scale-y-100 motion-reduce:after:transition-none',
    input:
      'rounded-[3px] border border-[#7b8784] bg-[#151b1c] ps-4 pe-[0.8rem] font-plex text-[0.93rem] font-medium tabular-nums',
    button: 'w-full bg-transparent',
    face: 'justify-between rounded-[3px] border border-[#88928d] bg-[#38403f] ps-[0.9rem] pe-[0.4rem] font-display font-bold',
  },
} as const;
type AvailabilityStatus = 'idle' | 'checking' | 'complete';

export type ControlPairProps = {
  theme: ControlTheme;
  name: string;
  email: string;
  onEmail: (value: string) => void;
  replay?: () => void;
  embedded?: boolean;
};

export function ControlPair({
  theme,
  name,
  email,
  onEmail,
  replay,
  embedded = false,
}: ControlPairProps) {
  const style = themeStyles[theme];
  const id = useId();
  const nameId = `${id}-theme`;
  const [riderName, setRiderName] = useState('');
  const [phone, setPhone] = useState('');
  const fields = [
    {
      key: 'name',
      label: 'Your name',
      type: 'text',
      placeholder: 'Alex Morgan',
      value: riderName,
      update: setRiderName,
    },
    {
      key: 'email',
      label: 'Your email',
      type: 'email',
      placeholder: 'rider@example.com',
      value: email,
      update: onEmail,
    },
    {
      key: 'phone',
      label: 'Phone number',
      type: 'tel',
      placeholder: '(480) 555-0123',
      value: phone,
      update: setPhone,
    },
  ] as const;
  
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
  function cancel() {
    setRiderName('');
    onEmail('');
    setPhone('');
    setStatus('idle');
  }

  const label = { idle: 'Check availability', checking: 'Checking…', complete: 'Preview complete' }[
    status
  ];

  return (
    <form
      className={cn(
        'grid min-w-0 gap-[1.35rem] font-sans',
        style.panel,
        embedded
          ? 'w-[min(100%,29rem)] p-[clamp(1.4rem,3vw,3.4rem)]'
          : 'px-[clamp(1.1rem,3.2vw,3rem)] py-[clamp(1.2rem,2.2vw,2.25rem)]',
      )}
      aria-labelledby={nameId}
      onSubmit={check}
    >
      <h2 id={nameId} className={cn('m-0 mb-4', style.heading)}>
        {name}
      </h2>
      <div className={cn('grid min-w-0 gap-5', !embedded && 'sm:grid-cols-3')}>
        {fields.map((field) => (
          <div className="min-w-0" key={field.key}>
            {/* eslint-disable-next-line jsx-a11y/label-has-associated-control -- TextInput forwards the generated field ID. */}
            <label className={cn('mb-[0.35rem] block', style.label)} htmlFor={`${id}-${field.key}`}>
              {field.label}
            </label>
            <div className={cn('group/field relative', style.well)}>
              <TextInput
                type={field.type}
                className={cn(
                  'block h-[46px] w-full min-w-0 py-0 text-inherit shadow-none outline-offset-3 placeholder:text-inherit placeholder:opacity-76 hover:not-focus:border-current focus:outline-2 focus:outline-offset-4 focus:outline-(--control-focus)',
                  style.input,
                  'leading-[inherit]',
                )}
                id={`${id}-${field.key}`}
                autoComplete="off"
                spellCheck={false}
                placeholder={field.placeholder}
                value={field.value}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  field.update(event.target.value)
                }
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-6">
        <button
          type="button"
          onClick={cancel}
          className={cn(
            'min-h-[46px] cursor-pointer px-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--control-focus)',
            theme === 'atlas' && 'border-b border-current font-spectral text-[1.2rem]',
            theme === 'gate' &&
              'border-2 border-current font-barlow text-[1.28rem] font-extrabold uppercase italic hover:bg-black/5',
            theme === 'instrument' &&
              'rounded-[3px] border border-[#7b8784] font-display font-semibold hover:bg-white/5',
          )}
        >
          Cancel
        </button>
        <ActionButton
          type="submit"
          className={cn(
            'group/action relative inline-grid h-auto min-h-[46px] max-w-56 touch-manipulation grid-cols-1 border-0 p-0 text-base font-normal text-inherit shadow-none text-shadow-none transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--control-focus) aria-disabled:cursor-progress',
            style.button,
            'flex-1 leading-[inherit]',
          )}
          aria-disabled={status === 'checking'}
          data-state={status}
        >
          <span
            className={cn(
              'relative isolate flex min-h-[46px] w-full items-center justify-center gap-[0.65rem] pr-5',
              style.face,
              theme === 'gate' &&
                status !== 'checking' &&
                'group-hover/action:not-group-active/action:-translate-x-[5px] group-hover/action:not-group-active/action:-translate-y-[5px]',
            )}
          >
            <span className="relative">{label}</span>
            {theme === 'atlas' && <TrailLine hoverable={status !== 'checking'} />}
            {theme === 'instrument' && <ArrowCap />}
          </span>
        </ActionButton>
      </div>
      <span role="status" className="sr-only">
        {status === 'complete' ? `${name} preview complete.` : ''}
      </span>
    </form>
  );
}
