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
        <p>核心团队真实项目经验</p>
        <div className="mobile-trust-metrics">
          <div className="mobile-trust-metric"><strong>{projectExperienceSummary.totalLabel}</strong><span>{projectExperienceSummary.unitLabel}</span></div>
          <div className="mobile-trust-metric"><strong>{projectExperienceSummary.selectedCaseCount}</strong><span>精选案例</span></div>
          <div className="mobile-trust-metric"><strong>{longTermProject?.period}</strong><span>六期持续项目</span></div>
        </div>
        <small>覆盖新能源、医药、制造、化工、物流等真实业务场景</small>
        <Link href="/experience">查看项目经验 →</Link>
      </div>
    </aside>
  );
}
