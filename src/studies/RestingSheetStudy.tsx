import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../components/Icons';
import { cn } from '../lib/cn';
import { SheetInventoryLink, SheetStudyFrame } from './SonoranSheetStudy';
import { chandler, type Dealer } from '../home/dealers';
import vehicle from '../../assets/home/sonoran-maverick-768.webp';
import posterUrl from '../../assets/studies/survey-sheet-poster.webp';
import filmUrl from '../../assets/studies/survey-sheet-wave.mp4';

type PaperPhase = 'static' | 'ready' | 'scrubbing' | 'playing' | 'loading';

interface PaperGesture {
  x: number;
  y: number;
  time: number;
}

interface PaperGrab extends PaperGesture {
  control: HTMLButtonElement;
  id: number;
  scrubbing: boolean;
}

interface RestingPaperProps {
  poster?: string;
  src?: string;
  children?: ReactNode;
  fit?: 'standalone' | 'fill';
  replayClassName?: string;
}

interface DataSaverConnection extends EventTarget {
  readonly saveData?: boolean;
}

const controls =
  'a, button, input, select, textarea, label, summary, [contenteditable], [role], [tabindex]';

export function RestingPaper({
  poster = posterUrl,
  src = filmUrl,
  children,
  fit = 'standalone',
  replayClassName,
}: RestingPaperProps) {
  const posterRef = useRef<HTMLImageElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<PaperPhase>('static');

  useEffect(() => {
    if (!filmRef.current?.parentElement?.parentElement || !posterRef.current) return undefined;
    const sheet = filmRef.current.parentElement.parentElement;
    const film = filmRef.current;
    const image = posterRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const { connection } = navigator as Navigator & { connection?: DataSaverConnection };
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const passive = { ...options, passive: true };
    let visible = false;
    let broken = !src;
    let introConsumed = false;
    let busy = false;
    let attempt = 0;
    let introTimer: number | undefined;
    let sweep: PaperGesture | null = null;
    let grab: PaperGrab | null = null;
    let seekFrame: number | undefined;
    let pendingTime: number | undefined;
    let suppressClick = false;

    function restingPhase() {
      return broken || reduced.matches ? 'static' : 'ready';
    }

    function releaseCapture() {
      if (seekFrame !== undefined) window.cancelAnimationFrame(seekFrame);
      seekFrame = undefined;
      if (!grab) return;
      const { control, id } = grab;
      grab = null;
      if (control.hasPointerCapture(id)) control.releasePointerCapture(id);
    }

    function stop() {
      window.clearTimeout(introTimer);
      attempt += 1;
      busy = false;
      sweep = null;
      pendingTime = undefined;
      if (grab) suppressClick = true;
      releaseCapture();
      film.pause();
      setPhase(restingPhase());
    }

    function seek(time: number) {
      if (film.readyState < 1) {
        pendingTime = time;
        return;
      }
      pendingTime = undefined;
      const target = Math.min(time, Math.max(0, film.duration - 0.04));
      if (Math.abs(film.currentTime - target) > 0.02) film.currentTime = target;
    }

    function start(explicit: boolean, from = 0, restart = false) {
      if ((busy && !restart) || !visible || document.hidden || reduced.matches || broken) return;
      if (connection?.saveData && !explicit) return;
      window.clearTimeout(introTimer);
      introConsumed = true;
      busy = true;
      attempt += 1;
      const current = attempt;
      setPhase((previous) => (previous === 'scrubbing' ? 'playing' : 'loading'));
      // Attach the URL here so reduced motion, Save-Data, and offscreen sheets stay poster-only.
      if (!film.hasAttribute('src')) film.src = src;
      if (restart && !film.paused) film.pause();
      seek(from);
      film.play().catch((error: unknown) => {
        if (current !== attempt) return;
        if (
          error &&
          typeof error === 'object' &&
          'name' in error &&
          error.name === 'NotSupportedError'
        )
          broken = true;
        stop();
      });
    }

    function considerIntro() {
      window.clearTimeout(introTimer);
      if (broken || reduced.matches || !visible || document.hidden || connection?.saveData) return;
      // Give the first, crisp poster frame a moment on screen before requesting the clip.
      if (!introConsumed && !grab && image.complete && image.naturalWidth) {
        introTimer = window.setTimeout(() => start(false), 320);
      }
    }

    function updateVisibility(onScreen: boolean) {
      visible = onScreen;
      if (visible && !document.hidden) considerIntro();
      else stop();
    }

    function measureVisibility() {
      const box = sheet.getBoundingClientRect();
      updateVisibility(
        box.width > 0 &&
          box.height > 0 &&
          box.bottom > 0 &&
          box.right > 0 &&
          box.top < window.innerHeight &&
          box.left < window.innerWidth,
      );
    }

    function preferenceChanged() {
      stop();
      considerIntro();
    }

    function overChildControl(target: EventTarget | null) {
      const control = target instanceof Element && target.closest(controls);
      return control && control !== sheet && sheet.contains(control);
    }

    function scheduleSeek() {
      if (!grab?.scrubbing || film.seeking || film.readyState < 1 || seekFrame !== undefined)
        return;
      // Only one seek in flight. After decoding, use the latest pull position.
      seekFrame = window.requestAnimationFrame(() => {
        seekFrame = undefined;
        if (grab?.scrubbing) seek(grab.time);
      });
    }

    function beginPull(event: PointerEvent) {
      const control = replay.current;
      if (
        !control ||
        !(event.target instanceof Node) ||
        !control.contains(event.target) ||
        !event.isPrimary ||
        event.button !== 0 ||
        !visible ||
        broken ||
        reduced.matches
      )
        return;
      window.clearTimeout(introTimer);
      suppressClick = false;
      grab = {
        control,
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        time: 0,
        scrubbing: false,
      };
      control.setPointerCapture(event.pointerId);
    }

    function pull(event: PointerEvent) {
      if (!grab) return;
      const distance = Math.hypot(event.clientX - grab.x, event.clientY - grab.y);
      if (!grab.scrubbing) {
        if (distance < 6) return;
        grab.scrubbing = true;
        introConsumed = true;
        busy = true;
        attempt += 1;
        pendingTime = undefined;
        film.pause();
        setPhase('loading');
        // A deliberate pull can load the first frames even on a Save-Data connection.
        film.preload = 'auto';
        if (!film.hasAttribute('src')) film.src = src;
      }
      grab.time = Math.min(distance / 100, 1) * 0.8;
      scheduleSeek();
    }

    function endPull(event: PointerEvent) {
      if (event.pointerId !== grab?.id) return;
      const { scrubbing, time } = grab;
      releaseCapture();
      if (scrubbing) {
        suppressClick = true;
        start(true, time, true);
      }
    }

    function cancelPull(event: PointerEvent) {
      if (event.pointerId === grab?.id) stop();
    }

    function pointerMove(event: PointerEvent) {
      if (event.pointerId === grab?.id) {
        pull(event);
        return;
      }
      if (
        event.pointerType === 'touch' ||
        event.buttons ||
        busy ||
        !visible ||
        broken ||
        reduced.matches ||
        connection?.saveData ||
        overChildControl(event.target)
      ) {
        sweep = null;
        return;
      }
      const { clientX: x, clientY: y, timeStamp: time } = event;
      if (!sweep || time - sweep.time > 220) sweep = { x, y, time };
      if (Math.hypot(x - sweep.x, y - sweep.y) >= 86) {
        sweep = null;
        start(false);
      }
    }

    function clickMap(event: MouseEvent) {
      if (event.target instanceof Node && replay.current?.contains(event.target)) {
        if (!suppressClick || !event.detail) start(true, 0, true);
        suppressClick = false;
        return;
      }
      if (event.defaultPrevented || event.button !== 0 || overChildControl(event.target)) return;
      if (window.getSelection()?.isCollapsed === false) return;
      start(true);
    }

    setPhase(restingPhase());
    film.addEventListener(
      'loadedmetadata',
      () => {
        if (pendingTime !== undefined) seek(pendingTime);
        scheduleSeek();
      },
      options,
    );
    function showScrubbedFrame() {
      if (grab?.scrubbing && !film.seeking) {
        setPhase('scrubbing');
        scheduleSeek();
      }
    }
    film.addEventListener('loadeddata', showScrubbedFrame, options);
    film.addEventListener('seeked', showScrubbedFrame, options);
    film.addEventListener(
      'playing',
      () => {
        if (busy && !grab?.scrubbing) setPhase('playing');
      },
      options,
    );
    film.addEventListener('ended', stop, options);
    film.addEventListener(
      'error',
      () => {
        if (!film.error || !film.hasAttribute('src')) return;
        broken = true;
        stop();
      },
      options,
    );
    image.addEventListener('load', considerIntro, options);
    sheet.addEventListener('pointerdown', beginPull, passive);
    sheet.addEventListener('pointermove', pointerMove, passive);
    sheet.addEventListener('pointerup', endPull, passive);
    sheet.addEventListener('pointercancel', cancelPull, passive);
    sheet.addEventListener('lostpointercapture', cancelPull, passive);
    window.addEventListener(
      'blur',
      () => {
        if (grab) stop();
      },
      options,
    );
    sheet.addEventListener(
      'pointerleave',
      () => {
        sweep = null;
      },
      passive,
    );
    sheet.addEventListener('click', clickMap, options);
    reduced.addEventListener('change', preferenceChanged, options);
    connection?.addEventListener('change', preferenceChanged, options);
    document.addEventListener('visibilitychange', () => updateVisibility(visible), options);
    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver(([entry]) => updateVisibility(entry.isIntersecting));
      observer.observe(sheet);
    } else {
      window.addEventListener('scroll', measureVisibility, { ...passive, capture: true });
      window.addEventListener('resize', measureVisibility, passive);
      measureVisibility();
    }

    return () => {
      attempt += 1;
      listeners.abort();
      releaseCapture();
      observer?.disconnect();
      window.clearTimeout(introTimer);
      film.pause();
      if (film.hasAttribute('src')) {
        film.removeAttribute('src');
        film.load();
      }
    };
  }, [poster, src]);

  return (
    <div
      className={cn(
        'isolate flex items-center bg-[#f3f1ea]',
        fit === 'fill'
          ? 'absolute inset-0'
          : 'relative min-h-[clamp(30rem,min(49vw,76svh),56rem)] [@media(max-width:44rem)]:min-h-[clamp(29rem,69svh,39rem)] [@media(max-width:44rem)]:items-start [@media(max-width:44rem)]:[--sheet-position:61%_50%]',
      )}
    >
      <div
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 overflow-hidden',
          fit === 'standalone' &&
            '[@media(max-width:44rem)]:after:absolute [@media(max-width:44rem)]:after:inset-0 [@media(max-width:44rem)]:after:bg-[linear-gradient(145deg,rgb(246_245_237/.86),transparent_55%)]',
        )}
        aria-hidden="true"
      >
        <img
          ref={posterRef}
          className="absolute inset-0 block size-full object-cover object-(--sheet-position,50%_50%)"
          src={poster}
          alt=""
          draggable="false"
        />
        <video
          ref={filmRef}
          className={cn(
            'absolute inset-0 block size-full object-cover object-(--sheet-position,50%_50%)',
            phase === 'playing' || phase === 'scrubbing' ? 'opacity-100' : 'opacity-0',
          )}
          muted
          playsInline
          preload="none"
          disablePictureInPicture
        />
      </div>
      {children}
      {phase !== 'static' && (
        <button
          ref={replay}
          className={cn(
            'absolute right-(--sheet-gutter,1.25rem) bottom-[clamp(1.25rem,2.8vw,3rem)] inline-flex min-h-11 cursor-grab touch-none items-center justify-center gap-[0.65rem] rounded-[8px] border border-[#2b3228]/32 bg-[#faf9f3] px-4 py-[0.65rem] font-sans text-[0.84rem] leading-[1.2] font-semibold text-[#273027] select-none hover:border-current active:cursor-grabbing',
            replayClassName,
          )}
          type="button"
          title="Drag to lift, or click to flick the map"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            width="20"
            height="14"
            viewBox="0 0 20 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          >
            <path d="M1 6c3.5 0 4-4 7-4s4 5 7 5c1.5 0 2.8-.8 4-1.8M1 10.5c3.5 0 4-4 7-4s4 5 7 5c1.5 0 2.8-.8 4-1.8" />
          </svg>
          Lift the map
        </button>
      )}
    </div>
  );
}

export function RestingSheetStudy({ dealer = chandler }: { dealer?: Dealer }) {
  return (
    <SheetStudyFrame dealer={dealer}>
      <RestingPaper poster={posterUrl} src={filmUrl}>
        <div className="pointer-events-none ms-(--sheet-gutter) py-14 [@media(max-width:44rem)]:py-11">
          <h1 className="mb-[clamp(1.5rem,2.8vw,3rem)] -ml-[0.055em] font-spectral text-[clamp(5.4rem,9.6vw,11.5rem)] leading-[0.8] font-normal tracking-[-0.078em] [@media(max-width:44rem)]:text-[clamp(4.8rem,14.8vw,6.5rem)]">
            Sonoran
            <br />
            Survey
          </h1>
          <SheetInventoryLink dealer={dealer} />
        </div>
      </RestingPaper>
      <a
        className="group flex min-h-32 items-center gap-[clamp(1.1rem,2.9vw,3.6rem)] border-y border-[#d9d9ce] px-(--sheet-gutter) py-4 text-inherit no-underline [@media(max-width:44rem)]:min-h-[6.4rem] [@media(max-width:30rem)]:gap-[0.85rem]"
        href={`${dealer.inventory.sideBySides}&customSearch=Maverick+R+MAX`}
      >
        <img
          className="h-auto w-[clamp(7rem,14vw,13rem)] [@media(max-width:44rem)]:w-[clamp(5.6rem,19vw,8rem)]"
          src={vehicle}
          width="768"
          height="401"
          alt=""
        />
        <div>
          <p className="mb-[0.22rem] text-[0.8rem] text-[#535c50]">Featured side-by-side</p>
          <h2 className="font-spectral text-[clamp(1.2rem,2vw,2.4rem)] leading-[1.12] font-normal tracking-[-0.045em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[0.13em]">
            Can-Am Maverick R MAX
          </h2>
        </div>
        <span className="ml-auto flex items-center gap-[0.6rem] text-[0.86rem] font-[650] whitespace-nowrap [@media(max-width:30rem)]:gap-0 [@media(max-width:30rem)]:text-[0]">
          Explore model <Icon name="arrow" size={18} />
        </span>
      </a>
    </SheetStudyFrame>
  );
}
