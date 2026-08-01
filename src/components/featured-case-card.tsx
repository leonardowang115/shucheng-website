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
  return (
    <aside className="mobile-hero-trust" aria-label="核心团队项目经验摘要">
      <div><strong>{projectExperienceSummary.totalLabel}</strong><span>{projectExperienceSummary.unitLabel}</span></div>
      <p>{projectExperienceSummary.cardDescription}</p>
      <small>{projectExperienceSummary.selectedCaseCount}个精选案例 · 新能源、医药、制造、化工、物流等行业</small>
      <Link href="/experience">查看项目经验 →</Link>
    </aside>
  );
}
