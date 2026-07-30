import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/section";
import { deliveryTiming, solutions } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("解决方案","围绕订单、库存、运输、报表、系统连接和其他业务管理场景，按企业真实流程解决问题。","/solutions");

export default function SolutionsPage() {
  return <><PageHero eyebrow="解决方案" title="从影响经营的具体环节开始" intro="数程不销售一套固定产品。我们先理解现状和经营影响，再选择流程优化、系统改造或工具建设的合适方式。"/>
    <section className="prototype-guidance shell" aria-labelledby="prototype-guidance-title"><div><span className="eyebrow">先确认方向</span><h2 id="prototype-guidance-title">{deliveryTiming.prototypeCommitment}</h2><p>{deliveryTiming.prototypeExplanation}</p></div><p>{deliveryTiming.developmentGate}</p></section>
    <nav className="anchor-nav shell" aria-label="解决方案目录">{solutions.map(x=><a key={x.id} href={`#${x.id}`}>{x.title}</a>)}</nav>
    <div className="shell solution-sections">{solutions.map((s,i)=><section id={s.id} key={s.id} className="solution-detail"><div className="detail-number">0{i+1}</div><div className="detail-main"><h2>{s.title}</h2><p className="detail-intro">{s.intro}</p><div className="detail-grid"><div><h3>常见现状</h3><p>{s.current}</p></div><div><h3>经营影响</h3><p>{s.impact}</p></div><div><h3>数程如何处理</h3><p>{s.approach}</p></div><div><h3>可交付成果</h3><p>{s.deliverables}</p></div></div><ContactCta label={`沟通${s.title}`}/></div></section>)}</div>
  </>;
}
