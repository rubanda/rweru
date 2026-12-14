import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isHolidaySeason,
  readHolidaySnowPreference,
  writeHolidaySnowPreference,
} from "../lib/holiday.ts";

describe("isHolidaySeason", () => {
  it("includes all of December", () => {
    assert.equal(isHolidaySeason(new Date(2026, 11, 1)), true);
    assert.equal(isHolidaySeason(new Date(2026, 11, 25)), true);
    assert.equal(isHolidaySeason(new Date(2026, 11, 31)), true);
  });

  it("includes Twelfth Night in early January", () => {
    assert.equal(isHolidaySeason(new Date(2027, 0, 1)), true);
    assert.equal(isHolidaySeason(new Date(2027, 0, 6)), true);
    assert.equal(isHolidaySeason(new Date(2027, 0, 7)), false);
  });

  it("excludes the rest of the year", () => {
    assert.equal(isHolidaySeason(new Date(2026, 10, 30)), false);
    assert.equal(isHolidaySeason(new Date(2026, 5, 15)), false);
    assert.equal(isHolidaySeason(new Date(2026, 1, 14)), false);
  });
});

describe("holiday snow preference", () => {
  it("keeps pause choice in session memory without localStorage", () => {
    const previousStorage = globalThis.localStorage;
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: {
        getItem() {
          throw new Error("storage blocked");
        },
        setItem() {
          throw new Error("storage blocked");
        },
      },
    });
    const previousWindow = globalThis.window;
    globalThis.window = {
      dispatchEvent() {
        return true;
      },
    };

    try {
      writeHolidaySnowPreference("off");
      assert.equal(readHolidaySnowPreference(), "off");
      writeHolidaySnowPreference("on");
      assert.equal(readHolidaySnowPreference(), "on");
    } finally {
      if (previousStorage === undefined) {
        delete globalThis.localStorage;
      } else {
        Object.defineProperty(globalThis, "localStorage", {
          configurable: true,
          value: previousStorage,
        });
      }
      if (previousWindow === undefined) {
        delete globalThis.window;
      } else {
        globalThis.window = previousWindow;
      }
    }
  });

  it("prefers localStorage so cross-tab updates win over session cache", () => {
    const store = new Map();
    const previousStorage = globalThis.localStorage;
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: {
        getItem(key) {
          return store.has(key) ? store.get(key) : null;
        },
        setItem(key, value) {
          store.set(key, String(value));
        },
      },
    });
    const previousWindow = globalThis.window;
    globalThis.window = {
      dispatchEvent() {
        return true;
      },
    };

    try {
      writeHolidaySnowPreference("off");
      assert.equal(readHolidaySnowPreference(), "off");
      store.set("rweru-holiday-snow", "on");
      assert.equal(readHolidaySnowPreference(), "on");
    } finally {
      if (previousStorage === undefined) {
        delete globalThis.localStorage;
      } else {
        Object.defineProperty(globalThis, "localStorage", {
          configurable: true,
          value: previousStorage,
        });
      }
      if (previousWindow === undefined) {
        delete globalThis.window;
      } else {
        globalThis.window = previousWindow;
      }
    }
  });
});
