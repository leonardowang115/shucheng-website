import { AnalyticsLink } from "@/components/analytics-link";
import { BusinessDemo } from "@/components/business-demo";
import { FeaturedCaseCard } from "@/components/featured-case-card";
import { Arrow, Phone } from "@/components/icons";
import { SectionTitle } from "@/components/section";
import {
  experiencePositioning,
  homeExperienceDirections,
} from "@/content/featured-case";
import { company, faqs, problems, solutions } from "@/content/site";

const differences = [
  ["深度业务适配", "从真实流程和管理目标出发，不让业务迁就固定模板。"],
  ["先看见，再开发", "先用流程和原型把方案讲清楚，再决定投入。"],
  ["短周期持续迭代", "把大项目拆成可见成果，逐步验证、持续交付。"],
  ["在现有基础上优化", "能连接和改造的系统，优先利用，不轻易推倒重来。"],
];
const delivery = ["初步沟通", "判断方向", "付费方案与原型", "迭代开发", "分阶段验收", "部署与支持"];

export default function Home() {
  return <div className="home-page">
    <section className="hero"><div className="shell hero-grid">
      <div className="hero-copy"><p className="eyebrow">业务流程优化 · 管理工具定制 · 系统建设</p><h1><span>让复杂的业务，</span><em>变得清晰、准确、可控</em></h1><p className="lead">数程根据企业实际流程，解决订单、库存、发货、运输和经营报表中的错漏、延误与信息割裂，减少错发漏发、库存积压和滞后的经营判断。</p><p className="hero-note">先判断问题，再决定优化流程、改造现有系统，还是建设新的管理工具。</p><div className="button-row"><AnalyticsLink className="button" href={`tel:${company.phone}`} event="phone_click"><Phone/>直接电话沟通</AnalyticsLink><AnalyticsLink className="button button-outline" href="/contact#booking" event="booking_open">预约通话<Arrow/></AnalyticsLink></div></div>
      <FeaturedCaseCard/>
    </div></section>
    <section className="proof"><div className="shell proof-row"><div><span>核心团队企业级项目经验</span><p>{experiencePositioning.total}，{experiencePositioning.industries}</p></div><ul>{["企业供应链执行","园区物流协同","异常与费用管理","多系统数据协同"].map(x=><li key={x}>{x}</li>)}</ul></div></section>
    <section className="section"><div className="shell"><SectionTitle eyebrow="经营难题" title="经营损失，往往从反复发生的错漏开始" intro="问题不一定是缺少软件，而是流程、信息和现有系统没有真正连起来。"/><div className="problem-grid">{problems.map(p=><article className="problem-card" key={p.title}><span>{p.n}</span><h3>{p.title}</h3><p>{p.text}</p><div><small>经营影响</small>{p.impact}</div></article>)}</div></div></section>
    <section className="section section-gray"><div className="shell"><SectionTitle eyebrow="解决方案" title="围绕实际业务解决问题，不套用一套固定产品" intro="从影响交付、库存、客户、现金和利润的关键环节开始。"/><div className="solution-grid">{solutions.map((s,i)=><AnalyticsLink event="solution_view" eventData={{solution:s.id}} href={`/solutions#${s.id}`} className="solution-card" key={s.id}><span>0{i+1}</span><h3>{s.title}</h3><p>{s.intro}</p><b>了解如何处理 <Arrow/></b></AnalyticsLink>)}</div></div></section>
    <section className="section dark-section"><div className="shell difference-grid"><div><SectionTitle eyebrow="数程的方式" title="系统适应业务，业务不迁就软件"/><p className="difference-summary">标准软件通常要求企业适应固定流程，传统开发往往先收需求再写代码。数程先判断真正影响经营的问题，用可交互原型确认方向，再分阶段投入。</p></div><div className="difference-list">{differences.map((d,i)=><div key={d[0]}><span>0{i+1}</span><h3>{d[0]}</h3><p>{d[1]}</p></div>)}</div></div></section>
    <section className="section"><div className="shell"><SectionTitle eyebrow="业务演示" title="一次订单变化，如何同步到库存、发货和运输" intro="客户修改订单数量，原仓库库存不足，需要拆分两个仓库发货。"/><BusinessDemo/></div></section>
    <section className="section section-gray"><div className="shell experience-grid"><div><SectionTitle eyebrow="项目经验" title="来自真实企业项目的一线经验"/><p>{experiencePositioning.industries}</p><p>{experiencePositioning.coverage}</p><AnalyticsLink event="experience_view" href="/experience" className="text-link">查看项目经验 <Arrow/></AnalyticsLink></div><div className="experience-evidence" aria-label="核心团队经验摘要">{homeExperienceDirections.map((direction, index) => <article key={direction.title}><span>方向 {String(index + 1).padStart(2, "0")}</span><strong>{direction.title}</strong><p>{direction.description}</p></article>)}</div></div></section>
    <section className="section"><div className="shell"><SectionTitle eyebrow="交付方式" title="先判断，后投入；先看见，再开发"/><ol className="delivery">{delivery.map((x,i)=><li key={x}><b>{String(i+1).padStart(2,"0")}</b><span>{x}</span></li>)}</ol><div className="assurances">{["核心团队直接参与","范围和验收提前明确","阶段成果持续可见","正式系统支持客户独立环境","数据和源码边界提前约定","全国远程交付","长三角及重要项目可现场沟通"].map(x=><span key={x}>✓ {x}</span>)}</div></div></section>
    <section className="section section-gray"><div className="shell faq-layout"><SectionTitle eyebrow="常见问题" title="沟通前，您可能想知道"/><div>{faqs.map((x,i)=><details key={x.q} open={i===0}><summary>{x.q}<span>＋</span></summary><p>{x.a}</p></details>)}</div></div></section>
    <section className="final-cta"><div className="shell"><p className="eyebrow">从一次简单沟通开始</p><h2>先聊清问题，再决定是否需要做系统</h2><p>不需要提前整理完整需求。简单说明目前最难管理、最容易出错或最影响业务的环节，数程会先帮助判断问题是否值得继续投入。</p><div className="button-row center-row"><AnalyticsLink className="button button-light" href={`tel:${company.phone}`} event="phone_click">立即拨打</AnalyticsLink><AnalyticsLink className="button button-ghost" href="/contact?duration=15#booking" event="booking_duration_15">预约15分钟</AnalyticsLink><AnalyticsLink className="button button-ghost" href="/contact?duration=30#booking" event="booking_duration_30">预约30分钟</AnalyticsLink></div></div></section>
  </div>;
}
