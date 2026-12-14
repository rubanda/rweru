"use client";

import { useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";
import {
  HOLIDAY_EVENT,
  isHolidaySeason,
  prefersReducedMotion,
  readHolidaySnowPreference,
  subscribeReducedMotion,
  writeHolidaySnowPreference,
} from "@/lib/holiday";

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

function seasonSnapshot() {
  return isHolidaySeason() && !prefersReducedMotion();
}

function snowOnSnapshot() {
  return readHolidaySnowPreference() === "on";
}

export function HolidayToggle() {
  const showControl = useSyncExternalStore(
    subscribe,
    seasonSnapshot,
    () => false,
  );
  const snowOn = useSyncExternalStore(subscribe, snowOnSnapshot, () => true);

  if (!showControl) return null;

  return (
    <button
      type="button"
      onClick={() => writeHolidaySnowPreference(snowOn ? "off" : "on")}
      aria-pressed={snowOn}
      aria-label={snowOn ? "Turn off holiday snow" : "Turn on holiday snow"}
      title={snowOn ? "Pause holiday snow" : "Show holiday snow"}
      className="flex size-9 shrink-0 items-center justify-center rounded-lg text-slate hover:bg-slate/5 sm:size-10"
    >
      <Snowflake
        size={18}
        aria-hidden
        className={snowOn ? "text-clay" : "opacity-50"}
      />
    </button>
  );
}
