"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import {
  HOLIDAY_EVENT,
  HOLIDAY_STORAGE_KEY,
  isHolidaySeason,
  prefersReducedMotion,
  readHolidaySnowPreference,
  subscribeReducedMotion,
} from "@/lib/holiday";

const FLAKE_COUNT = 36;

const flakes = Array.from({ length: FLAKE_COUNT }, (_, index) => {
  const size = 0.55 + ((index * 17) % 12) / 14;
  const left = ((index * 37) % 100) + (index % 3) * 0.4;
  const delay = ((index * 13) % 20) / 2;
  const duration = 11 + ((index * 7) % 12);
  const drift = ((index % 5) - 2) * 22;
  const opacity = 0.42 + ((index * 11) % 45) / 100;
  const kind = index % 5;
  return { size, left, delay, duration, drift, opacity, kind };
});

function subscribe(callback: () => void) {
  window.addEventListener(HOLIDAY_EVENT, callback);
  window.addEventListener("storage", callback);
  const unsubscribeMotion = subscribeReducedMotion(callback);
  return () => {
    window.removeEventListener(HOLIDAY_EVENT, callback);
    window.removeEventListener("storage", callback);
    unsubscribeMotion();
  };
}

function snowEnabledSnapshot() {
  return (
    isHolidaySeason() &&
    !prefersReducedMotion() &&
    readHolidaySnowPreference() === "on"
  );
}

function serverSnapshot() {
  return false;
}

function SnowflakeGlyph({ kind }: { kind: number }) {
  if (kind === 0) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="holiday-flake-svg">
        <path
          d="M12 2v20M4.9 6.5l14.2 11M4.9 17.5l14.2-11"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      </svg>
    );
  }
  if (kind === 1) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="holiday-flake-svg">
        <path
          d="M12 3v18M5 7.5l14 9M5 16.5l14-9M8 5.5l8 13M16 5.5l-8 13"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === 2) {
    return <span className="holiday-flake-dot" />;
  }
  if (kind === 3) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="holiday-flake-svg">
        <path
          d="M12 4v16M6.5 8l11 8M6.5 16l11-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M10 6.2h4M10 17.8h4M7.2 10.2v3.6M16.8 10.2v3.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return <span className="holiday-flake-crystal" />;
}

export function HolidayAtmosphere() {
  const enabled = useSyncExternalStore(
    subscribe,
    snowEnabledSnapshot,
    serverSnapshot,
  );

  if (!enabled) return null;

  return (
    <div
      className="holiday-atmosphere no-print print:hidden"
      aria-hidden
      data-holiday={HOLIDAY_STORAGE_KEY}
    >
      {flakes.map((flake, index) => (
        <span
          key={index}
          className="holiday-flake"
          style={
            {
              left: `${flake.left}%`,
              "--flake-size": `${flake.size}rem`,
              "--flake-delay": `${flake.delay}s`,
              "--flake-duration": `${flake.duration}s`,
              "--flake-drift": `${flake.drift}px`,
              "--flake-opacity": flake.opacity,
            } as CSSProperties
          }
        >
          <SnowflakeGlyph kind={flake.kind} />
        </span>
      ))}
    </div>
  );
}
