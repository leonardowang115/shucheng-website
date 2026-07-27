import type { Metadata } from "next";
import { PageHero } from "@/components/section";
import { company } from "@/content/site";

export const metadata: Metadata={title:"隐私政策",description:"数程官网预约沟通功能的个人信息收集、使用、保存与权利说明。",alternates:{canonical:"/privacy"}};
export default function PrivacyPage(){return <><PageHero eyebrow="隐私政策" title="我们如何使用和保护预约信息" intro="本政策适用于数程官网的联系与预约功能。最近更新：2026年7月27日。"/><article className="shell legal section"><h2>1. 收集的信息</h2><p>当您预约沟通时，我们收集称呼、手机号、邮箱、预约日期与时间；公司名称由您自愿提供。系统也会记录必要的提交时间、来源和防滥用验证结果。</p><h2>2. 使用目的</h2><p>这些信息仅用于确认预约、在约定时间与您联系、发送确认邮件，以及处理预约相关的调整或咨询。我们不会将预约信息用于与该目的无关的营销。</p><h2>3. 保存期限</h2><p>我们会在实现上述目的所需的合理期限内保存信息，并根据业务记录、争议处理和适用法律要求定期清理。若无继续保存的必要，将删除或匿名化处理。</p><h2>4. 第三方服务</h2><p>预约数据使用 Supabase 数据库服务保存，确认与内部通知通过 Resend 邮件服务发送，防滥用验证使用 Cloudflare Turnstile。相关服务可能按其基础设施处理必要数据。</p><h2>5. 您的权利</h2><p>您可以联系我们查询、更正或删除预约信息，也可以撤回授权。撤回不影响此前基于授权进行的处理。</p><h2>6. 联系方式</h2><p>公司：{company.fullName}<br/>联系电话：<a href={`tel:${company.phone}`}>{company.phoneDisplay}</a><br/>注册地址：{company.address}</p></article></>}
