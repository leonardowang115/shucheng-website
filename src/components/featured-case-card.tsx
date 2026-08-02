import Image from "next/image";
import Link from "next/link";
import {
  compactExperienceDisclaimer,
  projectExperienceSummary,
  selectedProjectCases,
} from "@/content/featured-case";

export function FeaturedCaseCard() {
  const featuredProjects = projectExperienceSummary.featuredProjectIds.flatMap((id) => {
    const project = selectedProjectCases.find((item) => item.id === id);
    if (!project?.heroPreview) return [];
    return [{
      id: project.id,
      title: project.heroPreview.title,
      fact: project.heroPreview.fact,
    }];
  });

  return (
    <aside className="featured-case" aria-labelledby="featured-case-title">
      <div className="featured-case-top">
        <span id="featured-case-title">核心团队真实项目经验</span>
      </div>

      <div className="featured-case-summary">
        <p className="sr-only">{projectExperienceSummary.headline}</p>
        <div className="featured-case-number" aria-hidden="true">
          <strong>{projectExperienceSummary.totalLabel}</strong>
          <span>{projectExperienceSummary.unitLabel}</span>
        </div>
        <p aria-hidden="true">{projectExperienceSummary.cardDescription}</p>
        <p>{projectExperienceSummary.industries}</p>
      </div>

      <div className="featured-projects">
        <h2>精选项目</h2>
        {featuredProjects.map((project) => (
          <Link
            className="featured-project-link"
            href={`/experience#${project.id}`}
            key={project.id}
          >
            <span>
              <strong>{project.title}</strong>
              <small>{project.fact}</small>
            </span>
            <i aria-hidden="true">→</i>
          </Link>
        ))}
      </div>

      <Link className="featured-case-all" href="/experience">
        查看全部项目经验 →
      </Link>

      <p className="featured-case-disclaimer">{compactExperienceDisclaimer}</p>
    </aside>
  );
}

export function MobileExperienceTrust() {
  const longTermProject = selectedProjectCases.find((project) => project.id === "global-supply-chain");
  return (
    <aside className="mobile-hero-trust" aria-label="核心团队项目经验摘要">
      <Image
        alt="抽象的企业数据与供应链连接网络"
        className="mobile-trust-image"
        fill
        sizes="(max-width: 600px) calc(100vw - 28px), 1px"
        src="/images/mobile-enterprise-network.webp"
      />
      <div className="mobile-trust-content">
        <p className="mobile-trust-brand">数程<span>｜核心团队真实项目经验</span></p>
        <div className="mobile-trust-metrics">
          <div className="mobile-trust-metric"><strong>{projectExperienceSummary.totalLabel}</strong><span>企业级项目经验</span></div>
          <div className="mobile-trust-metric"><strong>{projectExperienceSummary.selectedCaseCount}个</strong><span>官网精选案例</span></div>
          <div className="mobile-trust-metric"><strong>{projectExperienceSummary.representativeIndustryCount}类</strong><span>代表性行业场景</span></div>
        </div>
        <div className="mobile-trust-project">
          <strong>代表项目：{longTermProject?.detailTitle ?? longTermProject?.title}</strong>
          <span>{longTermProject?.period}，{longTermProject?.phaseLabel}，{longTermProject?.status}。</span>
        </div>
        <small>{projectExperienceSummary.industries}</small>
        <Link href="/experience">查看项目经验 →</Link>
        <p className="mobile-trust-disclaimer">{compactExperienceDisclaimer}</p>
      </div>
    </aside>
  );
}

export function MobileFeaturedProjects() {
  const projects = projectExperienceSummary.featuredProjectIds.flatMap((id) => {
    const project = selectedProjectCases.find((item) => item.id === id);
    return project ? [project] : [];
  });

  return <div className="home-mobile-featured-projects">
    <header><span>精选项目</span><h2>来自复杂企业业务现场的真实经验</h2></header>
    <div>
      {projects.map((project) => <article key={project.id}>
        <span>{project.industry}</span>
        <h3>{project.shortTitle}</h3>
        <p>{project.shortSummary}</p>
        <ul>{project.previewFacts?.slice(0, 2).map((fact) => <li key={fact}>{fact}</li>)}</ul>
        <Link href={`/experience#${project.id}`}>查看项目 →</Link>
      </article>)}
    </div>
    <Link className="home-mobile-featured-all" href="/experience">查看全部项目经验 →</Link>
  </div>;
}
