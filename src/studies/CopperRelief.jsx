import React from 'react';
import { useHeroPlayback } from './useHeroPlayback';
import film from '../../design-studies/copper-relief.mp4';
import poster from '../../design-studies/copper-relief.webp';

export function CopperRelief() {
  const { videoRef, playing, togglePlayback, onPlaying, onPause } = useHeroPlayback();

  return (
    <main
      className="relative isolate min-h-svh overflow-hidden bg-[#151616]"
      aria-label="Copper relief"
    >
      <video
        ref={videoRef}
        src={film}
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        aria-label="Copper contours rise into mountains as a dashed trail traces across the terrain."
        className="absolute inset-0 h-full w-full object-cover"
        onPlaying={onPlaying}
        onPause={onPause}
      />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={playing ? 'Pause animation' : 'Play animation'}
        title={playing ? 'Pause animation' : 'Play animation'}
        className="absolute right-5 bottom-5 grid size-11 cursor-pointer place-items-center rounded-full border border-white/35 bg-black/65 text-[#fff2dc] hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M4 3h3.5v12H4zm6.5 0H14v12h-3.5z' : 'M5 2.7v12.6L15 9z'} />
        </svg>
      </button>
    </main>
  );
}
