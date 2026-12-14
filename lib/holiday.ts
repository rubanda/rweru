/** Seasonal presentation window: 1 Dec through 6 Jan (Twelfth Night). */

export const HOLIDAY_STORAGE_KEY = "rweru-holiday-snow";
export const HOLIDAY_EVENT = "rweru-holiday-snow";

export type HolidaySnowPreference = "on" | "off";

export function isHolidaySeason(date: Date = new Date()): boolean {
  const month = date.getMonth(); // 0-indexed
  const day = date.getDate();
  if (month === 11) return true; // December
  if (month === 0 && day <= 6) return true; // early January
  return false;
}

export function readHolidaySnowPreference(): HolidaySnowPreference {
  try {
    const saved = localStorage.getItem(HOLIDAY_STORAGE_KEY);
    if (saved === "off" || saved === "on") return saved;
  } catch {
    /* Preference stays in memory for this visit. */
  }
  return "on";
}

export function writeHolidaySnowPreference(value: HolidaySnowPreference) {
  try {
    localStorage.setItem(HOLIDAY_STORAGE_KEY, value);
  } catch {
    /* Preference still applies for this visit. */
  }
  window.dispatchEvent(new Event(HOLIDAY_EVENT));
}
