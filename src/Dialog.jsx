import React, { useEffect, useId, useRef } from 'react';
import { Icon } from './Icons';
import { cn } from './lib/cn';

export function Dialog({ title, close, children, wide }) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    dialog.showModal();
    dialog.querySelector('[data-initial-focus]')?.focus();
    return () => {
      dialog.close();
      if (previous?.isConnected) previous.focus();
    };
  }, []);
  function dismissOnEscape(event) {
    if (event.key !== 'Escape' || event.nativeEvent.isComposing) return;
    event.preventDefault();
    close();
  }
  return <dialog ref={ref} aria-labelledby={titleId} className="modal open:bg-neutral/75"
    onKeyDownCapture={dismissOnEscape} onCancel={event => { event.preventDefault(); close(); }}
    onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <section className={cn('modal-box max-h-[90dvh] max-w-[29.375rem] overscroll-contain', wide && 'max-w-[49.375rem]')}>
      <div className="flex items-center justify-between gap-3">
        <h2 id={titleId} className="font-display text-3xl leading-tight font-bold tracking-tight">{title}</h2>
        <button type="button" className="btn btn-square btn-sm shrink-0" onClick={close} aria-label="Close dialog"><Icon name="close"/></button>
      </div>
      {children}
    </section>
  </dialog>;
}
