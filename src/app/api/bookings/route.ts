import { NextRequest, NextResponse } from "next/server";
import { isBookingServiceConfigured } from "@/lib/booking/config";
import { generateAvailability } from "@/lib/booking/rules";
import { bookingSchema } from "@/lib/booking/schema";
import { SlotConflictError, SupabaseBookingRepository } from "@/lib/booking/repository";
import { verifyTurnstile } from "@/lib/booking/turnstile";
import { sendBookingEmails } from "@/lib/booking/email";

export async function POST(request: NextRequest) {
  if (!isBookingServiceConfigured()) return NextResponse.json({available:false},{status:503});
  const json=await request.json().catch(()=>null), parsed=bookingSchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({error:"请检查填写内容。",fields:parsed.error.flatten().fieldErrors},{status:400});
  const ip=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()??"unknown";
  if (!(await verifyTurnstile(parsed.data.turnstileToken,ip))) return NextResponse.json({error:"人机验证未通过，请重试。"},{status:400});
  const repo=new SupabaseBookingRepository();
  const rateKey=Buffer.from(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(`${ip}:${parsed.data.phone}`))).toString("hex");
  try { if (!(await repo.allowAttempt(rateKey))) return NextResponse.json({error:"提交过于频繁，请稍后再试。"},{status:429}); }
  catch { return NextResponse.json({error:"预约服务暂时不可用，请稍后重试。"},{status:503}); }
  const date=parsed.data.slotStart.slice(0,10);
  const valid=generateAvailability(date,new Date(),new Set()).some(s=>s.start===new Date(parsed.data.slotStart).toISOString());
  if (!valid) return NextResponse.json({error:"该时间不可预约，请重新选择。"},{status:409});
  const key=request.headers.get("idempotency-key");
  if (!key || !/^[0-9a-f-]{36}$/i.test(key)) return NextResponse.json({error:"缺少有效的提交标识，请刷新后重试。"},{status:400});
  try {
    const reservation=await repo.reserve(parsed.data,key,"website");
    if (reservation.created) {
      const sent=await sendBookingEmails(parsed.data,reservation.referenceNo);
      await Promise.allSettled([repo.setEmailStatus(reservation.id,"customer",sent.customer?"sent":"failed"),repo.setEmailStatus(reservation.id,"internal",sent.internal?"sent":"failed")]);
    }
    return NextResponse.json({referenceNo:reservation.referenceNo,confirmed:true});
  } catch(error) {
    if (error instanceof SlotConflictError) return NextResponse.json({error:"该时段刚刚被预约，请重新选择。"},{status:409});
    return NextResponse.json({error:"预约暂时未能提交，请稍后重试或直接来电。"},{status:500});
  }
}
