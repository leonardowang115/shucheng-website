import { ContactCta } from "@/components/contact-cta";
import { BusinessIcon } from "@/components/icons";
import { PageHero, SectionTitle } from "@/components/section";
import { projectExperienceSummary } from "@/content/featured-case";
import { aboutMobilePresentation } from "@/content/mobile-presentation";
import { company } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "关于数程",
  "数程坚持先判断再开发、先原型再投入，让系统适应业务，并以分阶段方式交付。",
  "/about",
);

const principles = [
  ["系统适应业务", "从企业已经形成的有效做法出发，梳理真正需要改变的环节。"],
  ["先判断再开发", "先确认问题是否值得用系统解决，不为了做软件而做软件。"],
  ["先原型再投入", "让关键人员先看见、先讨论，减少开发后的反复推翻。"],
  ["分阶段交付", "把范围、成果和验收标准提前说清，让投入与结果持续可见。"],
  ["不封闭绑定客户", "数据、源码和独立环境的边界提前约定，不靠技术封闭留住客户。"],
] as const;

function PrinciplesSection({ className }: { className: string }) {
  return <section className={`section about-principles ${className}`}>
    <div className="shell">
      <SectionTitle eyebrow="我们的理念" title="好系统应该让工作更简单，也让管理更可靠" />
      <div className="principle-grid">
        {principles.map((principle, index) => <article key={principle[0]}><span>0{index + 1}</span><h3>{principle[0]}</h3><p>{principle[1]}</p></article>)}
      </div>
    </div>
  </section>;
}

function CapabilitiesSection({ className }: { className: string }) {
  return <section className={`section section-gray about-capabilities ${className}`}>
    <div className="shell capability-grid">
      <div>
        <BusinessIcon name="process" />
        <h2>业务与方案能力</h2>
        <strong className="about-experience-summary">{projectExperienceSummary.headline}</strong>
        <p>{projectExperienceSummary.description}</p>
        <p>核心经验覆盖订单、库存、发货、仓储、运输、关务、费用和经营报表。我们会把管理目标、实际动作和信息流放在一起判断。</p>
        <ul><li>识别真正影响经营的关键问题</li><li>梳理跨岗位、跨系统的业务流程</li><li>用原型提前验证方案是否可用</li></ul>
      </div>
      <div>
        <BusinessIcon name="delivery" />
        <h2>技术与交付能力</h2>
        <p>从工具定制、现有系统改造到完整业务系统建设，能够持续推进开发、部署、上线和后续支持。</p>
        <ul><li>现代 Web 业务系统建设</li><li>系统连接、数据同步与报表</li><li>云资源规划、部署与独立环境</li></ul>
      </div>
    </div>
  </section>;
}

function MobileCapabilityDirections() {
  return <section className="section section-gray about-mobile-directions" aria-labelledby="mobile-directions-title">
    <div className="shell">
      <SectionTitle eyebrow="数程的能力" title="从理解业务到持续优化" />
      <div>
        {aboutMobilePresentation.directions.map((direction) => <article key={direction.title}>
          <BusinessIcon name={direction.icon} />
          <h3>{direction.title}</h3>
          <p>{direction.description}</p>
        </article>)}
      </div>
    </div>
  </section>;
}

export default function AboutPage() {
  return <div className="about-page">
    <PageHero
      eyebrow="关于数程"
      title="解决问题，而不是增加一套没人愿意用的软件"
      intro="数程面向数字化能力不足的中小企业，用业务判断、方案设计与技术交付，帮助企业减少每天反复发生的错漏和延误。"
    />
    <section className="about-mobile-trust shell" aria-label="数程经验与交付摘要">
      {aboutMobilePresentation.metrics.map((metric) => <article key={metric.label}>
        <strong>{metric.value}</strong><span>{metric.label}</span>
      </article>)}
    </section>
    <MobileCapabilityDirections />
    <PrinciplesSection className="about-mobile-only" />
    <PrinciplesSection className="about-desktop-only" />
    <CapabilitiesSection className="about-desktop-only" />
    <section className="section about-company">
      <div className="shell company-info">
        <div><SectionTitle eyebrow="工商信息" title={company.fullName} /><p>{company.address}</p></div>
        <ContactCta label="与核心团队沟通" />
      </div>
    </section>
  </div>;
}
