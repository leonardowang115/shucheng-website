import "server-only";
import { formatInTimeZone } from "date-fns-tz";
import { createServerSupabase } from "@/lib/supabase/server";
import type { BookingInput } from "./schema";
import { BOOKING_TIMEZONE, slotRange } from "./rules";

export type Reservation = { id: string; referenceNo: string; created: boolean };
export class SlotConflictError extends Error {}

export interface BookingRepository {
  occupiedStarts(from: string, to: string): Promise<Set<string>>;
  allowAttempt(key: string): Promise<boolean>;
  reserve(input: BookingInput, idempotencyKey: string, source: string): Promise<Reservation>;
  setEmailStatus(id: string, kind: "customer" | "internal", status: "sent" | "failed"): Promise<void>;
}

export class SupabaseBookingRepository implements BookingRepository {
  async allowAttempt(key: string) {
    const { data,error }=await createServerSupabase().rpc("allow_booking_attempt",{p_attempt_key:key});
    if(error)throw error;
    return data===true;
  }
  async occupiedStarts(from: string, to: string) {
    const { data, error } = await createServerSupabase().from("blocked_slots").select("slot_start").gte("slot_start", from).lt("slot_start", to);
    if (error) throw error;
    return new Set((data ?? []).map(x => new Date(x.slot_start).toISOString()));
  }
  async reserve(input: BookingInput, idempotencyKey: string, source: string) {
    const range = slotRange(input.slotStart, input.durationMinutes);
    const referenceNo = `SC${formatInTimeZone(range.start, BOOKING_TIMEZONE, "yyyyMMddHHmm")}${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
    const { data, error } = await createServerSupabase().rpc("reserve_booking", {
      p_idempotency_key: idempotencyKey, p_reference_no: referenceNo, p_duration_minutes: input.durationMinutes,
      p_slot_start: range.start.toISOString(), p_slot_end: range.end.toISOString(), p_name: input.name,
      p_phone: input.phone, p_email: input.email, p_company: input.company, p_source: source,
    });
    if (error?.message.includes("slot_conflict") || error?.code === "23P01") throw new SlotConflictError("slot_conflict");
    if (error) throw error;
    const row = data?.[0];
    if (!row) throw new Error("Reservation was not returned");
    return { id: row.id, referenceNo: row.reference_no, created: row.created };
  }
  async setEmailStatus(id: string, kind: "customer" | "internal", status: "sent" | "failed") {
    const column = kind === "customer" ? "customer_email_status" : "internal_email_status";
    const { error } = await createServerSupabase().from("bookings").update({ [column]: status, updated_at: new Date().toISOString() }).eq("id", id);
    if (error) throw error;
  }
}
