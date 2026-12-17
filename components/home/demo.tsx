"use client";

import { useRef, useState } from "react";
import { PixelArt } from "./pixel-art";

const PLAY = ["##      ", "####    ", "######  ", "########", "######  ", "####    ", "##      "];

/** A short silent clip. Nothing downloads until someone presses play. */
export function Demo({ video, poster, label }: { video: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div className="demo">
      <video ref={ref} src={video} poster={poster} preload="none" muted playsInline loop controls={started} />
      {started ? null : (
        <button
          type="button"
          aria-label={label}
          onClick={() => {
            setStarted(true);
            ref.current?.play().catch(() => {});
            ref.current?.focus({ preventScroll: true });
          }}
        >
          <span>
            <PixelArt rows={PLAY} />
          </span>
        </button>
      )}
    </div>
  );
}
