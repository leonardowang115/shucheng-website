import { describe, expect, it } from "vitest";
import { bookingSchema } from "./schema";

const valid = { durationMinutes: 15, slotStart: "2026-07-28T02:00:00.000Z", name: "王先生", phone: "13182730823", email: "wang@example.com", company: "", consent: true, turnstileToken: "verified-token" };
describe("booking request validation", () => {
  it("accepts the two supported call durations", () => {
    expect(bookingSchema.safeParse(valid).success).toBe(true);
    expect(bookingSchema.safeParse({ ...valid, durationMinutes: 30 }).success).toBe(true);
  });
  it("rejects invalid contact details, consent, and arbitrary durations", () => {
    expect(bookingSchema.safeParse({ ...valid, phone: "123", consent: false }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, durationMinutes: 45 }).success).toBe(false);
  });
});
