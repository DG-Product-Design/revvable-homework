import { useEffect, useRef } from 'react';
import {
  type AnimationPlaybackControls,
  animate,
  easeInOut,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';

const rubber = '#ffd66e';
const water = '#a5e7db';
// Both paths start at the crest tip. Four matching cubic segments let the closed
// rim open on its right side while the left side stays curved through the turn.
const tireRim =
  'M64 17 C56.82 17 51 22.82 51 30 C51 37.18 56.82 43 64 43 C71.18 43 77 37.18 77 30 C77 22.82 71.18 17 64 17';
const insideCurl =
  'M80 15 C72 18 69.25 22.5 69.875 26.875 C70.5 31.25 74.5 35.5 80 38 C86 41 92.5 42.25 99.375 42.25 C106.25 42.25 113.5 41 121 39';
const crest = 'M80 15 C65 11 54 20 44 31 C32 44 19 46 6 44';
const ripples = 'M36 50 Q49 50 59 43 M79 44 Q89 51 102 49.5';
const duration = 4.8;

function Loop({ paused }: { paused: boolean }) {
  const cycle = useMotionValue(0);
  const playback = useRef<AnimationPlaybackControls | null>(null);
  const wave = useTransform(cycle, [0, 0.1, 0.43, 0.57, 0.9, 1], [0, 0, 1, 1, 0, 0], {
    ease: easeInOut,
  });
  const rim = useTransform(wave, [0, 1], [tireRim, insideCurl]);
  const ink = useTransform(wave, [0, 1], [rubber, water]);
  const weight = useTransform(wave, [0, 1], [2.3, 4.2]);
  const crestX = useTransform(wave, [0, 1], [-16, 0]);
  const crestY = useTransform(wave, [0, 1], [2, 0]);
  const tireOpacity = useTransform(wave, [0, 0.1, 0.42], [1, 1, 0]);
  const rotation = useTransform(cycle, [0, 1], [0, 360]);
  const crestLength = useTransform(wave, [0.4, 0.94], [0, 1]);
  const crestOpacity = useTransform(wave, [0.4, 0.58], [0, 1]);
  const rippleOpacity = useTransform(wave, [0.75, 0.96], [0, 0.8]);

  useEffect(() => {
    const controls = animate(cycle, [0, 1], { duration, ease: 'linear', repeat: Infinity });
    playback.current = controls;
    return () => controls.stop();
  }, [cycle]);
  useEffect(() => {
    if (paused) playback.current?.pause();
    else playback.current?.play();
  }, [paused]);

  return (
    <>
      <motion.g opacity={tireOpacity} stroke={rubber}>
        <motion.g
          className="origin-[64px_30px] [transform-box:view-box]"
          style={{ rotate: rotation }}
        >
          <circle cx="64" cy="30" r="18" strokeWidth="4" />
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${(i * 360) / 14} 64 30)`}
              d="m61.6 9.9 3.5 1.8"
              strokeWidth="2.8"
            />
          ))}
          <circle cx="64" cy="30" r="3.4" strokeWidth="2" />
          {[0, 72, 144, 216, 288].map((angle) => (
            <path
              key={angle}
              transform={`rotate(${angle} 64 30)`}
              d="M64 26.6 61.3 18.8"
              strokeWidth="2.3"
            />
          ))}
        </motion.g>
      </motion.g>
      <motion.path
        d={crest}
        style={{ x: crestX, y: crestY }}
        stroke={ink}
        strokeWidth={weight}
        pathLength={crestLength}
        opacity={crestOpacity}
      />
      <motion.path d={ripples} stroke={water} strokeWidth="1.4" opacity={rippleOpacity} />
      <motion.path d={rim} stroke={ink} strokeWidth={weight} />
    </>
  );
}

export type TireToWaveProps = { paused?: boolean; className?: string };

export function TireToWave({
  paused = false,
  className = 'block h-auto w-[clamp(6rem,10vw,8.75rem)]',
}: TireToWaveProps) {
  const reducedMotion = useReducedMotion();
  return (
    <svg
      className={className}
      viewBox="0 0 128 60"
      role="img"
      aria-label="Tire to wave"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {reducedMotion ? (
        <g stroke={water}>
          <path d={crest} strokeWidth="4.2" />
          <path d={ripples} strokeWidth="1.4" opacity=".8" />
          <path d={insideCurl} strokeWidth="4.2" />
        </g>
      ) : (
        <Loop paused={paused} />
      )}
    </svg>
  );
}
