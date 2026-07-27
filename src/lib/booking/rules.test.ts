import { describe, expect, it } from "vitest";
import { generateAvailability, slotRange } from "./rules";

describe("booking availability", () => {
  it("returns Shanghai half-hour slots between 09:00 and 21:00, at least 30 minutes ahead", () => {
    const now = new Date("2026-07-27T01:10:00.000Z"); // 09:10 Shanghai
    const slots = generateAvailability("2026-07-27", now, new Set());
    expect(slots[0]).toMatchObject({ time: "10:00", available: true });
    expect(slots.at(-1)?.time).toBe("20:30");
    expect(slots).toHaveLength(22);
  });

  it("marks occupied slots unavailable and rejects dates beyond 30 days", () => {
    const now = new Date("2026-07-27T00:00:00.000Z");
    const occupied = new Set(["2026-07-28T02:00:00.000Z"]);
    expect(generateAvailability("2026-07-28", now, occupied).find(x => x.time === "10:00")?.available).toBe(false);
    expect(generateAvailability("2026-08-27", now, occupied)).toEqual([]);
  });

  it("locks one 30-minute slot for either call duration", () => {
    expect(slotRange("2026-07-28T02:00:00.000Z", 15).end.toISOString()).toBe("2026-07-28T02:30:00.000Z");
    expect(slotRange("2026-07-28T02:00:00.000Z", 30).end.toISOString()).toBe("2026-07-28T02:30:00.000Z");
  });
});
