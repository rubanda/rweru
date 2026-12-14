"use client";

import { useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";
import {
  HOLIDAY_EVENT,
  isHolidaySeason,
  readHolidaySnowPreference,
  writeHolidaySnowPreference,
} from "@/lib/holiday";

function subscribe(callback: () => void) {
  window.addEventListener(HOLIDAY_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(HOLIDAY_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function seasonSnapshot() {
  return isHolidaySeason();
}

function snowOnSnapshot() {
  return readHolidaySnowPreference() === "on";
}

export function HolidayToggle() {
  const inSeason = useSyncExternalStore(subscribe, seasonSnapshot, () => false);
  const snowOn = useSyncExternalStore(subscribe, snowOnSnapshot, () => true);

  if (!inSeason) return null;

  return (
    <button
      type="button"
      onClick={() => writeHolidaySnowPreference(snowOn ? "off" : "on")}
      aria-pressed={snowOn}
      aria-label={snowOn ? "Turn off holiday snow" : "Turn on holiday snow"}
      title={snowOn ? "Pause holiday snow" : "Show holiday snow"}
      className="flex size-10 shrink-0 items-center justify-center rounded-lg text-slate hover:bg-slate/5"
    >
      <Snowflake
        size={18}
        aria-hidden
        className={snowOn ? "text-clay" : "opacity-50"}
      />
    </button>
  );
}
