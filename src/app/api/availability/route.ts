import { addDays } from "date-fns";
import { NextRequest, NextResponse } from "next/server";
import { isBookingServiceConfigured } from "@/lib/booking/config";
import { generateAvailability } from "@/lib/booking/rules";
import { SupabaseBookingRepository } from "@/lib/booking/repository";

export async function GET(request: NextRequest) {
  const date=request.nextUrl.searchParams.get("date")??"";
  if (!isBookingServiceConfigured()) {
    return NextResponse.json({ available:false },{status:503});
  }
  if (!date) return NextResponse.json({ available:true });
  try {
    const repo=new SupabaseBookingRepository();
    const from=new Date(`${date}T00:00:00+08:00`), to=addDays(from,1);
    const occupied=await repo.occupiedStarts(from.toISOString(),to.toISOString());
    return NextResponse.json({ date, timezone:"Asia/Shanghai", slots:generateAvailability(date,new Date(),occupied) });
  } catch {
    return NextResponse.json({ error:"暂时无法获取可预约时间，请稍后重试。" },{status:503});
  }
}
