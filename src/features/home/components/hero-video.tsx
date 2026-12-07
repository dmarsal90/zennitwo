'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const readCalm = () => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection?.saveData);
};
const noSubscription = () => () => {};

// The poster underneath is always there; the video is only mounted when motion is welcome, so reduced-motion and
// data-saver visitors never download it. It pauses off screen and in background tabs, and the button overrides all of it.
export function HeroVideo({ playLabel, pauseLabel }: { playLabel: string; pauseLabel: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const visible = useRef(true);
  // The server snapshot is calm, so the first paint (and hydration) never includes the video element.
  const calm = useSyncExternalStore(noSubscription, readCalm, () => true);
  const [requested, setRequested] = useState(false);
  const mounted = !calm || requested;
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!mounted || !box.current) return;
    const sync = () => {
      const el = video.current;
      if (!el) return;
      if (visible.current && !document.hidden && !userPaused.current) void el.play().catch(() => {});
      else el.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      sync();
    });
    observer.observe(box.current);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [mounted]);

  function toggle() {
    const el = video.current;
    if (!el) {
      userPaused.current = false;
      setRequested(true);
    } else if (el.paused) {
      userPaused.current = false;
      void el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  }

  return (
    <div ref={box} className="absolute inset-0">
      {mounted && (
        <video
          ref={video}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPlaying={() => setStarted(true)}
          onPause={() => setPlaying(false)}
          className={`absolute inset-0 size-full object-cover object-[62%_center] transition-opacity duration-500 sm:object-center ${started ? 'opacity-100' : 'opacity-0'}`}
        >
          <source src="/hero/hero.webm" type='video/webm; codecs="av1"' />
          <source src="/hero/hero.mp4" type="video/mp4" />
        </video>
      )}
      {/* The darkening layer sits above the video so the headline stays readable on any frame. */}
      <div aria-hidden className="absolute inset-0 bg-black/30" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full border-2 border-white bg-black/60 text-white hover:bg-black/80"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">
          {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
        </svg>
      </button>
    </div>
  );
}
