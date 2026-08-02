import { AnalyticsLink } from "@/components/analytics-link";
import { BusinessDemo } from "@/components/business-demo";
import { FeaturedCaseCard, MobileExperienceTrust, MobileFeaturedProjects } from "@/components/featured-case-card";
import { Arrow, BusinessIcon, Phone, type BusinessIconName } from "@/components/icons";
import { SectionTitle } from "@/components/section";
import {
  experiencePositioning,
  homeExperienceDirections,
  projectExperienceSummary,
} from "@/content/featured-case";
import { company, deliveryTiming, faqs, problems, solutions } from "@/content/site";
import { homeMobileDelivery } from "@/content/mobile-presentation";

const differences = [
  ["深度业务适配", "从真实流程和管理目标出发，不让业务迁就固定模板。"],
  ["先看见，再开发", "先用流程和原型把方案讲清楚，再决定投入。"],
  ["短周期持续迭代", "把大项目拆成可见成果，逐步验证、持续交付。"],
  ["在现有基础上优化", "能连接和改造的系统，优先利用，不轻易推倒重来。"],
];
const delivery = ["初步沟通", "判断方向", "付费方案与原型", "迭代开发", "分阶段验收", "部署与支持"];
const heroAdvantages = [
  ["按实际业务定制", "不要求企业迁就固定软件。", "custom"],
  [deliveryTiming.prototypeTitle, deliveryTiming.prototypeCondition, "prototype"],
  ["确认方向再开发", "先确认流程和页面，降低正式开发后发现方向不适合的风险。", "delivery"],
] as const;
const mobileProcess = ["订单", "库存", "发货", "运输", "结算"];

export default function Home() {
  return <div className="home-page">
    <section className="hero"><div className="shell hero-grid">
      <div className="hero-copy"><p className="hero-kicker">不要再只靠 Excel、邮件和微信群管理业务</p><h1><span className="hero-desktop-first-line">订单不漏，库存可查，</span><span className="hero-mobile-first-line">订单不漏，库存可查</span><em><span className="hero-desktop-line">发货和经营情况随时有数</span><span className="hero-mobile-line">发货进度和<b>经营情况</b>随时有数</span></em></h1><div className="hero-description"><div className="hero-desktop-description"><p>数程帮助企业把分散的订单、库存、发货、运输和经营数据连接起来，减少重复录入、信息传错、进度不清和月底反复对账。</p><p>不套固定软件，按照企业实际流程定制。不会提系统需求也没关系，我们先提供可交互原型，方向确认后再开始开发。</p></div><p className="hero-mobile-description">把分散在表格和群消息里的订单、库存、发货与经营数据接起来，减少漏单、传错和反复确认。</p></div><div className="hero-mobile-prototype"><BusinessIcon name="prototype"/><p>{deliveryTiming.mobilePrototypeLead}<strong>{deliveryTiming.mobilePrototypeEmphasis}</strong>{deliveryTiming.mobilePrototypeTail}</p></div><div className="hero-advantages">{heroAdvantages.map((advantage,index)=><article key={advantage[0]}><BusinessIcon name={advantage[2] as BusinessIconName}/><span>{String(index+1).padStart(2,"0")}</span><h2>{advantage[0]}</h2><p>{advantage[1]}</p></article>)}</div><div className="button-row hero-actions"><AnalyticsLink className="button" href={`tel:${company.phone}`} event="phone_click"><Phone/>直接电话沟通</AnalyticsLink><AnalyticsLink className="button button-outline" href="/contact#booking" event="booking_open">预约通话<Arrow/></AnalyticsLink></div></div>
      <FeaturedCaseCard/>
    </div></section>
    <section className="mobile-experience-section"><div className="shell"><MobileExperienceTrust/></div></section>
    <section className="proof"><div className="shell proof-row"><div><span>来自企业级项目的一线经验</span><p>核心团队项目经验覆盖订单、仓储、园区物流、运输执行、自动调度、费用管理、异常预警和多系统协同。</p></div><ul>{homeExperienceDirections.map((direction)=><li key={direction.title}>{direction.title}</li>)}</ul><ol className="mobile-process-strip" aria-label="从订单到结算的业务流程">{mobileProcess.map((item,index)=><li key={item}><span>{index+1}</span><strong>{item}</strong></li>)}</ol></div></section>
    <section className="section home-problems"><div className="shell"><SectionTitle eyebrow="经营难题" title="经营损失，往往从反复发生的错漏开始" intro="问题不一定是缺少软件，而是流程、信息和现有系统没有真正连起来。"/><div className="problem-grid">{problems.map(p=><article className="problem-card" key={p.title}><BusinessIcon name={p.icon as BusinessIconName}/><span>{p.n}</span><h3><span className="problem-desktop-title">{p.title}</span><span className="problem-mobile-title">{p.mobileTitle}</span></h3><p>{p.text}</p><div><small>经营影响</small><span className="problem-desktop-impact">{p.impact}</span><span className="problem-mobile-impact">{p.mobileImpact}</span></div></article>)}</div></div></section>
    <section className="section section-gray home-solutions"><div className="shell"><SectionTitle eyebrow="解决方案" title="围绕实际业务解决问题，不套用一套固定产品" intro="从影响交付、库存、客户、现金和利润的关键环节开始。"/><div className="solution-grid">{solutions.map((s,i)=><AnalyticsLink event="solution_view" eventData={{solution:s.id}} href={`/solutions#${s.id}`} className="solution-card" key={s.id}><BusinessIcon name={s.id as BusinessIconName}/><span>0{i+1}</span><h3>{s.title}</h3><p className="solution-card-intro">{s.intro}</p><div className="solution-card-mobile-copy"><p><small>常见问题</small>{s.current}</p><p><small>解决方向</small>{s.approach}</p></div><b>了解如何处理 <Arrow/></b></AnalyticsLink>)}</div></div></section>
    <section className="section dark-section home-method"><div className="shell difference-grid"><div><SectionTitle eyebrow="数程的方式" title="系统适应业务，业务不迁就软件"/><p className="difference-summary">标准软件通常要求企业适应固定流程，传统开发往往先收需求再写代码。数程先判断真正影响经营的问题，用可交互原型确认方向，再分阶段投入。</p></div><div className="difference-list">{differences.map((d,i)=><div key={d[0]}><span>0{i+1}</span><h3>{d[0]}</h3><p>{d[1]}</p></div>)}</div></div><div className="shell home-mobile-delivery"><header><span>合作方式</span><h2>先看见方向，再分阶段投入</h2></header><ol>{homeMobileDelivery.map((step,index)=><li key={step.title}><span>{String(index+1).padStart(2,"0")}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol></div></section>
    <section className="section home-business-demo"><div className="shell"><SectionTitle eyebrow="业务演示" title="一次订单变化，如何同步到库存、发货和运输" intro="客户修改订单数量，原仓库库存不足，需要拆分两个仓库发货。"/><BusinessDemo/></div></section>
    <section className="section section-gray home-projects"><div className="shell experience-grid"><div><SectionTitle eyebrow="项目经验" title="来自真实企业项目的一线经验"/><p>{projectExperienceSummary.description}。</p><p>{experiencePositioning.coverage}</p><AnalyticsLink event="experience_view" href="/experience" className="text-link">查看项目经验 <Arrow/></AnalyticsLink></div><div className="experience-evidence" aria-label="核心团队经验摘要">{homeExperienceDirections.map((direction, index) => <article key={direction.title}><span>方向 {String(index + 1).padStart(2,"0")}</span><strong>{direction.title}</strong><p>{direction.description}</p></article>)}</div></div><MobileFeaturedProjects/></section>
    <section className="section home-desktop-delivery"><div className="shell"><SectionTitle eyebrow="交付方式" title="先判断，后投入；先看见，再开发"/><ol className="delivery">{delivery.map((x,i)=><li key={x}><b>{String(i+1).padStart(2,"0")}</b><span>{x}</span></li>)}</ol><div className="delivery-guidance"><div><strong>{deliveryTiming.prototypeCommitment}</strong><p>{deliveryTiming.prototypeExplanation}</p><p>{deliveryTiming.developmentGate}</p></div><p>{deliveryTiming.firstVersion}</p></div><div className="assurances">{["核心团队直接参与","范围和验收提前明确","阶段成果持续可见","正式系统支持客户独立环境","数据和源码边界提前约定","全国远程交付","长三角及重要项目可现场沟通"].map(x=><span key={x}>✓ {x}</span>)}</div></div></section>
    <section className="section section-gray"><div className="shell faq-layout"><SectionTitle eyebrow="常见问题" title="沟通前，您可能想知道"/><div>{faqs.map((x,i)=><details key={x.q} open={i===0}><summary>{x.q}<span>＋</span></summary><p>{x.a}</p></details>)}</div></div></section>
    <section className="final-cta"><div className="shell"><p className="eyebrow">从一次简单沟通开始</p><h2>先聊清问题，再决定是否需要做系统</h2><p>不需要提前整理完整需求。简单说明目前最难管理、最容易出错或最影响业务的环节，数程会先帮助判断问题是否值得继续投入。</p><div className="button-row center-row"><AnalyticsLink className="button button-light" href={`tel:${company.phone}`} event="phone_click">立即拨打</AnalyticsLink><AnalyticsLink className="button button-ghost" href="/contact?duration=15#booking" event="booking_duration_15">预约15分钟</AnalyticsLink><AnalyticsLink className="button button-ghost" href="/contact?duration=30#booking" event="booking_duration_30">预约30分钟</AnalyticsLink></div></div></section>
  </div>;
}
