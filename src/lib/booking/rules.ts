import { addDays, addMinutes, isAfter, isBefore, parseISO, startOfDay } from "date-fns";
import { formatInTimeZone, fromZonedTime, toZonedTime } from "date-fns-tz";

export const BOOKING_TIMEZONE = "Asia/Shanghai";

export type AvailabilitySlot = { start: string; time: string; available: boolean };

export function slotRange(slotStart: string, duration: 15 | 30) {
  void duration;
  const start = parseISO(slotStart);
  return { start, end: addMinutes(start, 30) };
}

export function generateAvailability(date: string, now: Date, occupiedStarts: Set<string>): AvailabilitySlot[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return [];
  const localNow = toZonedTime(now, BOOKING_TIMEZONE);
  const targetLocal = new Date(`${date}T00:00:00`);
  const today = startOfDay(localNow);
  if (isBefore(targetLocal, today) || isAfter(targetLocal, addDays(today, 30))) return [];

  const cutoff = addMinutes(now, 30);
  const slots: AvailabilitySlot[] = [];
  for (let hour = 9; hour < 21; hour++) {
    for (const minute of [0, 30]) {
      const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      const start = fromZonedTime(`${date} ${time}`, BOOKING_TIMEZONE);
      if (isBefore(start, cutoff)) continue;
      const iso = start.toISOString();
      slots.push({ start: iso, time: formatInTimeZone(start, BOOKING_TIMEZONE, "HH:mm"), available: !occupiedStarts.has(iso) });
    }
  }
  return slots;
}
