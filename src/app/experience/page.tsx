import Image from "next/image";
import { ContactCta } from "@/components/contact-cta";
import { PageHero, SectionTitle } from "@/components/section";
import {
  experienceCapabilities,
  experienceDisclaimer,
  experiencePageCoverage,
  experiencePageIntro,
  experiencePositioning,
  featuredProjectCase,
  projectCases,
  type CaseMedia,
  type ProjectCase,
} from "@/content/featured-case";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "核心团队项目经验",
  "了解数程核心团队在供应链数字化、跨系统协同与微软 Azure 企业项目中的经验。",
  "/experience",
);

function CapabilityTags({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="case-tags" aria-label="项目能力">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function CaseMediaGallery({ media }: { media?: CaseMedia[] }) {
  if (!media?.length) return null;
  return (
    <div className="case-media" aria-label="脱敏项目资料">
      {media.map((item) => (
        <figure key={item.src}>
          <div className="case-media-frame">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          {item.caption && <figcaption>{item.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: ProjectCase }) {
  return (
    <article className="project-case-card">
      <span className="case-client">{project.clientLabel}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <CapabilityTags items={project.capabilities} />
      {project.result?.map((paragraph) => (
        <p className="case-card-result" key={paragraph}>{paragraph}</p>
      ))}
    </article>
  );
}

export default function ExperiencePage() {
  const publishedCases = projectCases.filter((project) => project.published);
  const keyDirections = publishedCases.filter(
    (project) => project.level === "featured" && project.id !== featuredProjectCase.id,
  );
  const industryCases = publishedCases.filter((project) => project.level === "industry");
  const otherCases = publishedCases.filter((project) => project.level === "other");
  const project = publishedCases.find((item) => item.id === featuredProjectCase.id);

  return (
    <div className="experience-system">
      <PageHero
        eyebrow="项目经验"
        title="来自真实企业项目的一线经验"
        intro={experiencePageIntro}
      />

      <section className="experience-positioning">
        <div className="shell">
          <p>{experiencePositioning.role}</p>
          <strong>{experiencePositioning.capability}</strong>
          <p>{experiencePositioning.scope}</p>
          <p className="experience-coverage">{experiencePageCoverage}</p>
        </div>
      </section>

      {project && <section className="section">
        <div className="shell">
          <SectionTitle
            eyebrow="重点案例"
            title={`${project.clientLabel}｜${project.title}平台`}
            intro="从车辆到场前的预约开始，连接园区现场、内部运输和叉车执行。"
          />

          <article className="featured-project">
            <dl className="case-meta-list">
              <div><dt>行业</dt><dd>{project.industry}</dd></div>
              <div><dt>时间</dt><dd>{project.period}</dd></div>
              <div><dt>角色</dt><dd>{project.role}</dd></div>
              <div><dt>状态</dt><dd>{project.status}</dd></div>
            </dl>

            <div className="case-context-grid">
              <section>
                <h3>项目背景</h3>
                {project.background?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
              <section>
                <h3>核心问题</h3>
                <ul className="case-problem-list">
                  {project.problems?.map((problem) => <li key={problem}>{problem}</li>)}
                </ul>
              </section>
            </div>

            <section className="case-build">
              <h3>建设内容</h3>
              <div className="case-solution-grid">
                {project.solutions?.map((solution, index) => (
                  <article key={solution.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h4>{solution.title}</h4>
                    <p>{solution.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="case-scale">
              <h3>项目规模</h3>
              <ul>
                {project.detailMetrics?.map((metric) => <li key={metric}>{metric}</li>)}
              </ul>
            </section>

            <CaseMediaGallery media={project.media} />

            <section className="case-outcome">
              <h3>项目结果</h3>
              {project.result?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          </article>
        </div>
      </section>}

      <section className="section section-gray">
        <div className="shell">
          <SectionTitle
            eyebrow="重点项目方向"
            title="覆盖跨区域供应链与制造现场协同"
            intro="以下项目仅呈现已确认的参与范围和事实性结果，不公开客户名称及敏感业务数据。"
          />
          <div className="case-grid case-grid-two">
            {keyDirections.map((item) => <ProjectCard project={item} key={item.id} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionTitle
            eyebrow="行业应用案例"
            title="从线下单据到现场执行，按业务问题建设工具"
          />
          <div className="case-grid case-grid-two">
            {industryCases.map((item) => <ProjectCard project={item} key={item.id} />)}
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="shell">
          <SectionTitle eyebrow="其他参与项目" title="更多企业业务系统实践" />
          <div className="other-project-grid">
            {otherCases.map((item) => <ProjectCard project={item} key={item.id} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionTitle
            eyebrow="能力矩阵"
            title="核心团队经验覆盖供应链业务的多个关键环节"
            intro="根据企业已有系统和实际问题，选择局部改造、系统连接或新建管理工具，不要求一次性替换全部系统。"
          />
          <div className="experience-capability-matrix">
            {experienceCapabilities.map((capability, index) => (
              <article key={capability.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="experience-close">
        <div className="shell">
          <p className="experience-disclaimer">{experienceDisclaimer}</p>
          <div className="inline-cta">
            <div>
              <span className="eyebrow">沟通实际问题</span>
              <h2>把企业级项目经验，转化为适合当前阶段的方案</h2>
            </div>
            <ContactCta />
          </div>
        </div>
      </section>
    </div>
  );
}
