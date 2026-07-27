import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import { PageHero, SectionTitle } from "@/components/section";

export const metadata: Metadata = { title: "核心团队项目经验", description: "了解数程核心团队在供应链数字化、跨系统协同与微软 Azure 企业项目中的经验。", alternates: { canonical: "/experience" } };
const modules = [
  ["天合光能供应链数字化","核心团队曾参与天合光能供应链数字化建设，围绕真实业务流程推进方案、系统与落地工作。经验来自大型企业复杂场景，也让我们更清楚哪些能力值得为中小企业保留。"],
  ["国内及海外业务场景","经验覆盖国内与海外订单交付，涉及不同时区、组织、仓库与业务规则之间的协同，以及关务、费用等跨环节信息。"],
  ["TMS、WMS、CMS、OMS、ERP 协同","企业的问题往往不在某一个系统，而在系统之间。团队积累了从订单、库存到运输、关务和报表的数据与流程协同经验。"],
  ["微软 Azure 企业项目经验","团队具备微软 Azure 企业客户项目管理、云资源规划与搭建经验，能够兼顾业务方案、技术架构、部署安全和项目交付。"],
  ["能力如何应用于中小企业","不复制大型企业的复杂度，而是提取其中可用的方法：明确流程、统一口径、减少人工传递、让异常可见，并用适合当前阶段的成本逐步建设。"],
];
export default function ExperiencePage(){return <><PageHero eyebrow="项目经验" title="核心团队项目经验" intro="以下内容是数程核心团队在过往企业项目中积累的经验，不代表相关企业与数程已经建立客户合同关系。"/><section className="section"><div className="shell experience-page"><SectionTitle title="复杂项目训练出的，不只是技术能力" intro="更重要的是判断业务问题、协调多方信息，并把方案真正推进到上线。"/>{modules.map((x,i)=><article key={x[0]}><span>{String(i+1).padStart(2,"0")}</span><div><h2>{x[0]}</h2><p>{x[1]}</p></div></article>)}<div className="inline-cta"><h2>把企业级经验，转化为适合当前阶段的方案</h2><ContactCta/></div></div></section></>}
