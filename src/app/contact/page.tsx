import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { PageHero } from "@/components/section";
import { company } from "@/content/site";

export const metadata:Metadata={title:"联系与预约",description:"预约与数程进行15分钟快速沟通或30分钟完整初步沟通，我们将在约定时间主动致电。",alternates:{canonical:"/contact"}};
export default async function ContactPage({searchParams}:{searchParams:Promise<{duration?:string}>}){const params=await searchParams;const initialDuration=params.duration==="30"?30:15;return <><PageHero eyebrow="联系与预约" title="先用一次沟通，把问题判断清楚" intro="不需要提交长篇需求。选择 15 或 30 分钟，简单说明当前最难管理的环节即可。"/><section className="section contact-section"><div className="shell contact-layout"><aside><h2>直接联系</h2><div className="contact-item"><span>业务沟通</span><a href={`tel:${company.phone}`}>{company.phoneDisplay}</a><p>适合业务问题、合作方式与首次沟通。</p></div><div className="contact-item"><span>技术与项目沟通</span><a href={`tel:${company.technicalPhone}`}>{company.technicalPhoneDisplay}</a><p>适合在途项目、技术方案与交付沟通。</p></div><div className="delivery-note"><b>交付范围</b><p>全国远程交付；长三角及重要项目可现场支持。</p></div></aside><div id="booking"><BookingForm initialDuration={initialDuration}/></div></div></section></>}
