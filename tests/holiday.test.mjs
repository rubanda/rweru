import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isHolidaySeason } from "../lib/holiday.ts";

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
