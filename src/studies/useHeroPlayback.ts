import { useEffect, useRef, useState } from 'react';

function setPlayback(video: HTMLVideoElement, play: boolean) {
  if (play && !document.hidden) {
    // Browsers can require a gesture. The play button stays available in that case.
    video.play().catch(() => {});
  } else {
    video.pause();
  }
}

export function useHeroPlayback() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wantsMotion = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncVisibility = () => setPlayback(video, wantsMotion.current);
    const syncPreference = () => {
      wantsMotion.current = !preference.matches;
      syncVisibility();
    };
    syncPreference();
    preference.addEventListener('change', syncPreference);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      preference.removeEventListener('change', syncPreference);
      document.removeEventListener('visibilitychange', syncVisibility);
      video.pause();
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    wantsMotion.current = video.paused;
    setPlayback(video, wantsMotion.current);
  }

  return {
    videoRef,
    playing,
    togglePlayback,
    onPlaying: () => setPlaying(true),
    onPause: () => setPlaying(false),
  };
}
