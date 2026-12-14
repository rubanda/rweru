"use client";

import { useSyncExternalStore } from "react";
import { brand } from "@/lib/brand";
import { isHolidaySeason } from "@/lib/holiday";

const defaultLine = `${brand.short} — Building technology for Africa's future`;
const holidayLine = `${brand.short} — Season’s greetings from Kigali`;

function subscribe() {
  return () => {};
}

function clientSnapshot() {
  return isHolidaySeason() ? holidayLine : defaultLine;
}

function serverSnapshot() {
  // Stable SSR/hydration text; clientSnapshot replaces it after mount.
  return defaultLine;
}

export function HeroMeta() {
  const line = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  return <p className="fade-up text-meta mb-6 min-h-[2.5em]">{line}</p>;
}
