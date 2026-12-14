"use client";

import { useSyncExternalStore } from "react";
import { brand } from "@/lib/brand";
import { isHolidaySeason } from "@/lib/holiday";

const defaultLine = `${brand.short} — Building technology for Africa's future`;
const holidayLine = `${brand.short} — Season’s greetings from Kigali`;

function subscribe() {
  return () => {};
}

function snapshot() {
  return isHolidaySeason() ? holidayLine : defaultLine;
}

export function HeroMeta() {
  const line = useSyncExternalStore(subscribe, snapshot, snapshot);
  return (
    <p className="fade-up text-meta mb-6 min-h-[2.5em]" suppressHydrationWarning>
      {line}
    </p>
  );
}
