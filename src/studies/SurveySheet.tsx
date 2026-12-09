import { useEffect, useRef, type ComponentPropsWithRef } from 'react';
import { cn } from '../lib/cn';
import { resolveRippleSetting, rippleDefaults, type RippleSettings } from './rippleSettings';

import type { PaperPoint, PaperRipple } from './paperRipple';

export interface SurveySheetProps extends ComponentPropsWithRef<'div'>, Partial<RippleSettings> {
  texture: string;
  mediaClassName?: string;
}

interface PointerSample extends PaperPoint {
  tap: boolean;
}

export function SurveySheet({
  texture,
  mediaClassName,
  rippleEllipticity = rippleDefaults.rippleEllipticity,
  rippleTravel = rippleDefaults.rippleTravel,
  rippleLiftHeight = rippleDefaults.rippleLiftHeight,
  rippleSize = rippleDefaults.rippleSize,
  rippleSettleTime = rippleDefaults.rippleSettleTime,
  rippleFlickSensitivity = rippleDefaults.rippleFlickSensitivity,
  children,
  className,
  ...props
}: SurveySheetProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<PaperRipple | null>(null);
  const settingsRef = useRef<RippleSettings>(rippleDefaults);
  const resumeHoverRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const wasFlat = settingsRef.current?.rippleLiftHeight === 0;
    settingsRef.current = {
      rippleEllipticity,
      rippleTravel,
      rippleLiftHeight: resolveRippleSetting('rippleLiftHeight', rippleLiftHeight),
      rippleSize,
      rippleSettleTime,
      rippleFlickSensitivity,
    };
    rendererRef.current?.configure(settingsRef.current);
    if (wasFlat && settingsRef.current.rippleLiftHeight) resumeHoverRef.current?.();
  }, [
    rippleEllipticity,
    rippleTravel,
    rippleLiftHeight,
    rippleSize,
    rippleSettleTime,
    rippleFlickSensitivity,
  ]);

  useEffect(() => {
    if (!imageRef.current || !canvasRef.current?.parentElement?.parentElement) return undefined;
    const sheet = canvasRef.current.parentElement.parentElement;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listeners = new AbortController();
    const passive = { signal: listeners.signal, passive: true };
    let loading = false;
    let pointer: PointerSample | null = null;
    let touch: PaperPoint | null = null;
    let disposed = false;

    function canRender() {
      return (
        image.complete &&
        image.naturalWidth &&
        settingsRef.current.rippleLiftHeight &&
        !reduced.matches &&
        !document.hidden
      );
    }
    function update() {
      if (!pointer || !canRender()) return;
      if (rendererRef.current) {
        rendererRef.current.move(pointer.x, pointer.y, pointer.tap);
        if (pointer.tap) pointer = null;
      } else if (!loading) {
        loading = true;
        import('./paperRipple')
          .then(({ createPaperRipple }) => {
            if (disposed) return;
            if (!pointer || !canRender()) {
              loading = false;
              return;
            }
            rendererRef.current = createPaperRipple(image, canvas);
            if (rendererRef.current) {
              rendererRef.current.configure(settingsRef.current);
              update();
            }
          })
          .catch(() => {}); // The printed image stays in place if enhancement is unavailable.
      }
    }

    resumeHoverRef.current = () => {
      if (pointer && !pointer.tap) update();
    };

    function move(event: PointerEvent) {
      if (event.pointerType === 'touch') return;
      pointer = { x: event.clientX, y: event.clientY, tap: false };
      update();
    }
    function leave() {
      pointer = null;
      rendererRef.current?.release();
    }
    function reset() {
      pointer = null;
      touch = null;
      rendererRef.current?.reset();
    }
    function touchDown(event: PointerEvent) {
      if (event.pointerType === 'touch' && event.isPrimary)
        touch = { x: event.clientX, y: event.clientY };
    }
    function touchUp(event: PointerEvent) {
      if (event.pointerType !== 'touch' || !touch) return;
      if (Math.hypot(event.clientX - touch.x, event.clientY - touch.y) < 8) {
        pointer = { x: event.clientX, y: event.clientY, tap: true };
        update();
      }
      touch = null;
    }

    sheet.addEventListener('pointermove', move, passive);
    sheet.addEventListener(
      'pointerleave',
      (event) => {
        if (event.pointerType !== 'touch') leave();
      },
      passive,
    );
    sheet.addEventListener('pointerdown', touchDown, passive);
    sheet.addEventListener('pointerup', touchUp, passive);
    sheet.addEventListener('pointercancel', reset, passive);
    image.addEventListener('load', update, passive);
    window.addEventListener('blur', reset, passive);
    window.addEventListener('scroll', reset, { ...passive, capture: true });
    reduced.addEventListener('change', reset, passive);
    document.addEventListener('visibilitychange', reset, passive);
    return () => {
      disposed = true;
      listeners.abort();
      resumeHoverRef.current = null;
      rendererRef.current?.dispose();
      rendererRef.current = null;
    };
  }, [texture]);

  return (
    // The wrapper forwards native attributes and event handlers to its caller's div.
    // eslint-disable-next-line react/jsx-props-no-spreading
    <div {...props} className={cn('relative isolate', className)}>
      <div
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]',
          mediaClassName,
        )}
        aria-hidden="true"
      >
        <img
          ref={imageRef}
          className="absolute inset-0 block size-full object-cover [object-position:var(--sheet-position,50%_50%)]"
          src={texture}
          alt=""
          draggable="false"
        />
        <canvas ref={canvasRef} className="absolute inset-0 block size-full" />
      </div>
      {children}
    </div>
  );
}
