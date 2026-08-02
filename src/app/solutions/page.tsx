import { ContactCta } from "@/components/contact-cta";
import { BusinessIcon, type BusinessIconName } from "@/components/icons";
import { PageHero } from "@/components/section";
import { deliveryTiming, solutions } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "解决方案",
  "围绕订单、库存、运输、报表、系统连接和其他业务管理场景，按企业真实流程解决问题。",
  "/solutions",
);

type Solution = (typeof solutions)[number];

function SolutionDetailContent({ solution }: { solution: Solution }) {
  return <>
    <div className="detail-grid">
      <div><h3>常见现状</h3><p>{solution.current}</p></div>
      <div><h3>经营影响</h3><p>{solution.impact}</p></div>
      <div><h3>数程如何处理</h3><p>{solution.approach}</p></div>
      <div><h3>可交付成果</h3><p>{solution.deliverables}</p></div>
    </div>
    <ContactCta label={`沟通${solution.title}`} />
  </>;
}

export default function SolutionsPage() {
  return <>
    <PageHero
      eyebrow="解决方案"
      title="从影响经营的具体环节开始"
      intro="数程不销售一套固定产品。我们先理解现状和经营影响，再选择流程优化、系统改造或工具建设的合适方式。"
    />
    <section className="mobile-solution-overview shell" aria-label="解决方案快速查看">
      {solutions.map((solution) => <article className="mobile-solution-card" key={solution.id}>
        <BusinessIcon name={solution.id as BusinessIconName} />
        <div>
          <h2>{solution.title}</h2>
          <p><b>常见问题</b>{solution.current}</p>
          <p><b>处理方向</b>{solution.approach}</p>
          <a href={`#${solution.id}`}>查看详细方案 →</a>
        </div>
      </article>)}
    </section>
    <section className="prototype-guidance shell" aria-labelledby="prototype-guidance-title">
      <div><span className="eyebrow">先确认方向</span><h2 id="prototype-guidance-title">{deliveryTiming.prototypeCommitment}</h2><p>{deliveryTiming.prototypeExplanation}</p></div>
      <p>{deliveryTiming.developmentGate}</p>
    </section>
    <nav className="anchor-nav shell" aria-label="解决方案目录">
      {solutions.map((solution) => <a key={solution.id} href={`#${solution.id}`}>{solution.title}</a>)}
    </nav>
    <div className="shell solution-sections">
      {solutions.map((solution, index) => <section id={solution.id} key={solution.id} className="solution-detail">
        <div className="detail-number">0{index + 1}</div>
        <div className="detail-main">
          <h2>{solution.title}</h2>
          <p className="detail-intro">{solution.intro}</p>
          <div className="solution-desktop-detail"><SolutionDetailContent solution={solution} /></div>
          <details className="solution-mobile-detail">
            <summary><span>查看问题与解决方式</span><i aria-hidden="true">＋</i></summary>
            <SolutionDetailContent solution={solution} />
          </details>
        </div>
      </section>)}
    </div>
  </>;
}
