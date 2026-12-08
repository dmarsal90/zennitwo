'use client';

import { useState, useSyncExternalStore } from 'react';

const readCalm = () => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(connection?.saveData);
};
const noSubscription = () => () => {};

// The poster underneath is always there; the video is only mounted when motion is welcome, so reduced-motion and
// data-saver visitors never download it. It loops with no controls (client decision, see docs/accessibility.md).
export function HeroVideo() {
  // The server snapshot is calm, so the first paint (and hydration) never includes the video element.
  const calm = useSyncExternalStore(noSubscription, readCalm, () => true);
  const [started, setStarted] = useState(false);

  return (
    <>
      {!calm && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          onPlaying={() => setStarted(true)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${started ? 'opacity-100' : 'opacity-0'}`}
        >
          <source src="/hero/hero.webm" type='video/webm; codecs="av1"' />
          <source src="/hero/hero.mp4" type="video/mp4" />
        </video>
      )}
      {/* Darkening for the headline printed over the picture; phones print it underneath, so they need none. */}
      <div aria-hidden className="absolute inset-0 hidden bg-black/30 sm:block" />
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-gradient-to-r from-black/55 via-black/15 to-transparent sm:block"
      />
    </>
  );
}
