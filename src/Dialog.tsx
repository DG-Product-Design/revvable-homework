import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from './Icons';
import { cn } from './lib/cn';

interface DialogProps {
  title: string;
  close: () => void;
  children: ReactNode;
  wide?: boolean;
}

export function Dialog({ title, close, children, wide }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    const previous = document.activeElement;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[data-initial-focus]')?.focus();
    return () => {
      dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, []);
  function dismissOnEscape(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Escape' || event.nativeEvent.isComposing) return;
    event.preventDefault();
    close();
  }
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className="modal open:bg-neutral/75"
      onKeyDownCapture={dismissOnEscape}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
    >
      <section
        className={cn(
          'modal-box relative z-[1] max-h-[90dvh] max-w-[29.375rem] overscroll-contain',
          wide && 'max-w-[49.375rem]',
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id={titleId} className="font-display text-3xl leading-tight font-bold tracking-tight">
            {title}
          </h2>
          <button
            type="button"
            className="btn btn-square btn-sm shrink-0"
            onClick={close}
            aria-label="Close dialog"
          >
            <Icon name="close" />
          </button>
        </div>
        {children}
      </section>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Dismiss dialog"
        onClick={close}
        className="absolute inset-0 z-0 cursor-default"
      />
    </dialog>
  );
}
