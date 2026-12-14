/** Seasonal presentation window: 1 Dec through 6 Jan (Twelfth Night). */

export const HOLIDAY_STORAGE_KEY = "rweru-holiday-snow";
export const HOLIDAY_EVENT = "rweru-holiday-snow";

export type HolidaySnowPreference = "on" | "off";

/** Keeps the pause choice for this visit when localStorage is unavailable. */
let sessionPreference: HolidaySnowPreference | null = null;

export function isHolidaySeason(date: Date = new Date()): boolean {
  const month = date.getMonth(); // 0-indexed
  const day = date.getDate();
  if (month === 11) return true; // December
  if (month === 0 && day <= 6) return true; // early January
  return false;
}

export function readHolidaySnowPreference(): HolidaySnowPreference {
  if (sessionPreference) return sessionPreference;
  try {
    const saved = localStorage.getItem(HOLIDAY_STORAGE_KEY);
    if (saved === "off" || saved === "on") {
      sessionPreference = saved;
      return saved;
    }
  } catch {
    /* Fall through to the seasonal default. */
  }
  return "on";
}

export function writeHolidaySnowPreference(value: HolidaySnowPreference) {
  sessionPreference = value;
  try {
    localStorage.setItem(HOLIDAY_STORAGE_KEY, value);
  } catch {
    /* Session preference still applies for this visit. */
  }
  window.dispatchEvent(new Event(HOLIDAY_EVENT));
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
