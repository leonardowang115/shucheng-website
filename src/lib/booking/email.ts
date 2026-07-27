import "server-only";
import { Resend } from "resend";
import { formatInTimeZone } from "date-fns-tz";
import type { BookingInput } from "./schema";
import { BOOKING_TIMEZONE } from "./rules";
import { company } from "@/content/site";

function mailClient() { const key=process.env.RESEND_API_KEY; return key ? new Resend(key) : null; }
function escapeHtml(value:string){return value.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]!))}
export async function sendBookingEmails(input: BookingInput, referenceNo: string) {
  const resend=mailClient(), from=process.env.RESEND_FROM_EMAIL;
  if (!resend || !from) return { customer: false, internal: false };
  const date=formatInTimeZone(input.slotStart,BOOKING_TIMEZONE,"yyyy年M月d日 HH:mm"), name=escapeHtml(input.name), phone=escapeHtml(input.phone), email=escapeHtml(input.email), companyName=escapeHtml(input.company||"未填写");
  const customer = await resend.emails.send({from,to:input.email,subject:"预约已确认｜Your call with 数程 is confirmed",html:`<h2>预约已确认 / Call confirmed</h2><p>日期与时间 / Date & time：${date}（Asia/Shanghai）</p><p>时长 / Duration：${input.durationMinutes} 分钟 / minutes</p><p>联系电话 / Your phone：${phone}</p><p>数程将在约定时间主动致电。We will call you at the scheduled time.</p><p>预约编号 / Reference：${referenceNo}</p><p>调整预约请直接致电 / To change: ${company.phoneDisplay}</p>`}).then(()=>true).catch(()=>false);
  const internal = await resend.emails.send({from,to:process.env.INTERNAL_NOTIFICATION_EMAIL??company.email,subject:`新预约｜${date}｜${input.durationMinutes}分钟｜${input.name.replace(/[\r\n]/g," ")}`,html:`<p>称呼：${name}</p><p>手机号：${phone}</p><p>邮箱：${email}</p><p>公司：${companyName}</p><p>时间：${date}</p><p>时长：${input.durationMinutes}分钟</p><p>预约编号：${referenceNo}</p><p>来源：website</p>`}).then(()=>true).catch(()=>false);
  return { customer, internal };
}
