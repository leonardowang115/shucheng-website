import Image from "next/image";
import { ContactCta } from "@/components/contact-cta";
import { PageHero, SectionTitle } from "@/components/section";
import { ResponsiveDisclosure } from "@/components/responsive-disclosure";
import { BusinessIcon } from "@/components/icons";
import {
  experienceCapabilities,
  experienceDisclaimer,
  experiencePageIntro,
  experiencePositioning,
  projectExperienceSummary,
  selectedProjectCases,
  type CaseMedia,
  type ProjectCase,
} from "@/content/featured-case";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "核心团队项目经验",
  "了解数程核心团队在供应链数字化、跨系统协同与微软 Azure 企业项目中的经验。",
  "/experience",
);

function CapabilityTags({ items }: { items: string[] }) {
  if (!items.length) return null;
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

function ExperienceCaseNav({ projects }: { projects: ProjectCase[] }) {
  return (
    <nav className="experience-case-nav" aria-label="全部项目快速导航">
      {projects.map((project) => (
        <a href={`#${project.id}`} key={project.id}>
          <span>{project.industry}</span>
          <strong>{project.shortTitle}</strong>
        </a>
      ))}
    </nav>
  );
}

function DetailedFeaturedCase({ project, mobileOpen = false }: { project: ProjectCase; mobileOpen?: boolean }) {
  const titleId = `${project.id}-title`;
  const metadata = [
    ["行业", project.industry],
    ["时间", project.period],
    ["项目阶段", project.phaseLabel],
    ["业务范围", project.scopeLabel],
    ["角色", project.role],
    ["状态", project.status],
  ].filter((item): item is [string, string] => Boolean(item[1]));
  const responsibilityParagraphs = Array.isArray(project.responsibility)
    ? project.responsibility
    : project.responsibility
      ? [project.responsibility]
      : [];

  return (
    <article
      className="featured-project featured-experience-case"
      id={project.id}
      aria-labelledby={titleId}
    >
      <header className="featured-case-header">
        <div className="experience-case-header">
          <div>
            <span className="case-client">{project.clientLabel}</span>
            <h2 id={titleId}>{project.detailTitle ?? project.title}</h2>
          </div>
          <span>{project.number} / 重点案例</span>
        </div>

        <dl className={`case-meta-list${project.evolution ? " case-meta-long-term" : ""}`}>
          {metadata.map(([label, value]) => (
            <div className={project.evolution && label === "角色" ? "case-meta-wide" : undefined} key={label}>
              <dt>{label}</dt><dd>{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="featured-case-mobile-summary">
        <p>{project.shortSummary}</p>
        <ul>{project.detailMetrics?.slice(0, 3).map((metric) => <li key={metric}>{metric}</li>)}</ul>
        {project.result?.[0] && <div><strong>项目结果</strong><p>{project.result[0]}</p></div>}
      </div>

      <ResponsiveDisclosure
        className="featured-case-disclosure"
        closeLabel="收起完整案例"
        mobileOpen={mobileOpen}
        openLabel="展开完整案例"
      >
        <div className="featured-case-body">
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

          {responsibilityParagraphs.length ? (
            <section className="case-responsibility">
              <h3>核心团队职责</h3>
              {responsibilityParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ) : null}

          {project.evolution && (
            <section className="case-evolution">
              <div>
                <h3>{project.evolution.title}</h3>
                <p>{project.evolution.description}</p>
              </div>
              <ol>
                {project.evolution.stages.map((stage, index) => (
                  <li key={stage}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{stage}</strong>
                  </li>
                ))}
              </ol>
            </section>
          )}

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

          <CaseMediaGallery media={project.media} />
        </div>

        <footer className="featured-case-footer">
          <section className={`case-scale${project.evolution ? " case-scale-expanded" : ""}`}>
            <h3>项目范围与已确认事实</h3>
            <ul>
              {project.detailMetrics?.map((metric) => <li key={metric}>{metric}</li>)}
            </ul>
          </section>

          <section className="case-outcome">
            <h3>项目结果</h3>
            {project.result?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        </footer>
      </ResponsiveDisclosure>
    </article>
  );
}

function ProjectCard({ project }: { project: ProjectCase }) {
  const titleId = `${project.id}-title`;
  const evidence = [
    ["原来的问题", project.problemSummary],
    ["核心团队参与", project.participation],
    ["建设内容", project.buildSummary],
    ["最终变化", project.changeSummary],
    ["已确认内容", project.confirmedScope],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <article className="project-case-card" id={project.id} aria-labelledby={titleId}>
      <header className="supporting-case-header">
        <span className="case-client">{project.clientLabel}</span>
        <span className="case-card-number">{project.number} / {project.industry}</span>
        <h3 id={titleId}>{project.detailTitle ?? project.title}</h3>
      </header>
      <ResponsiveDisclosure className="supporting-case-disclosure">
        <div className="supporting-case-body">
          {evidence.length ? (
            <dl className="case-evidence-list">
              {evidence.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : <p>{project.summary}</p>}
          <CapabilityTags items={project.capabilities} />
          <CaseMediaGallery media={project.media} />
        </div>
      </ResponsiveDisclosure>
    </article>
  );
}

export default function ExperiencePage() {
  const publishedCases = selectedProjectCases;
  const featuredCases = publishedCases.filter((project) => project.level === "featured");
  const industryCases = publishedCases.filter((project) => project.level === "industry");
  const otherCases = publishedCases.filter((project) => project.level === "other");
  return (
    <div className="experience-system">
      <PageHero
        eyebrow="项目经验"
        title="来自真实企业项目的一线经验"
        intro={experiencePageIntro}
      />

      <section className="experience-mobile-overview shell" aria-label="项目经验概览">
        <div><strong>{projectExperienceSummary.totalLabel}</strong><span>{projectExperienceSummary.unitLabel}</span></div>
        <div><strong>{projectExperienceSummary.selectedCaseCount}</strong><span>个精选案例</span></div>
        <p>{projectExperienceSummary.industries}</p>
        <nav className="experience-mobile-featured-links" aria-label="三个重点案例">
          {featuredCases.map((project) => <a href={`#${project.id}`} key={project.id}>{project.shortTitle}<span>↓</span></a>)}
        </nav>
      </section>

      <section className="experience-positioning">
        <div className="shell">
          <strong>{projectExperienceSummary.headline}</strong>
          <p>{projectExperienceSummary.selectedCasesDescription}</p>
          <p className="experience-coverage">{experiencePositioning.coverage}</p>
        </div>
      </section>

      <section className="experience-nav-section">
        <div className="shell">
          <div className="experience-nav-heading">
            <span>{projectExperienceSummary.selectedCaseCount}个精选项目</span>
            <p>按行业和业务场景快速查看{projectExperienceSummary.selectedCaseCount}个项目经验</p>
          </div>
          <ExperienceCaseNav projects={publishedCases} />
        </div>
      </section>

      <section className="section experience-featured-section">
        <div className="shell">
          <SectionTitle
            eyebrow="三个重点案例"
            title="从园区现场到全球供应链的复杂业务系统实践"
            intro="重点展示已确认的项目范围、建设内容与事实性结果。"
          />
          <div className="featured-experience-list">
            {featuredCases.map((project) => (
              <DetailedFeaturedCase project={project} key={project.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-gray experience-supporting-section">
        <div className="shell">
          <SectionTitle
            eyebrow="两个行业应用案例"
            title="从线下单据到现场执行，按业务问题建设工具"
          />
          <div className="case-grid case-grid-two">
            {industryCases.map((project) => <ProjectCard project={project} key={project.id} />)}
          </div>
        </div>
      </section>

      <section className="section experience-supporting-section experience-supporting-section-light">
        <div className="shell">
          <SectionTitle eyebrow="三个其他参与项目" title="更多企业业务系统实践" />
          <div className="other-project-grid">
            {otherCases.map((project) => <ProjectCard project={project} key={project.id} />)}
          </div>
        </div>
      </section>

      <section className="section section-gray experience-capabilities-section">
        <div className="shell">
          <SectionTitle
            eyebrow="能力矩阵"
            title="核心团队经验覆盖供应链业务的多个关键环节"
          />
          <div className="experience-capability-matrix">
            {experienceCapabilities.map((capability, index) => (
              <article key={capability.title}>
                <BusinessIcon name="process" />
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            ))}
          </div>
          <p className="capability-matrix-note">
            根据企业已有系统和实际问题，选择局部改造、系统连接或新建管理工具，不要求一次性替换全部系统。
          </p>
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
