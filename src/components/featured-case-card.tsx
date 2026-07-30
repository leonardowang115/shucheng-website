import Link from "next/link";
import {
  compactExperienceDisclaimer,
  projectCases,
  projectExperienceSummary,
} from "@/content/featured-case";

export function FeaturedCaseCard() {
  const featuredProjects = projectExperienceSummary.featuredProjectIds.flatMap((id) => {
    const project = projectCases.find((item) => item.published && item.id === id);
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
        <p className="sr-only">{projectExperienceSummary.accessibleDescription}</p>
        <div className="featured-case-number" aria-hidden="true">
          <strong>{projectExperienceSummary.totalLabel}</strong>
          <span>{projectExperienceSummary.unitLabel}</span>
        </div>
        <p aria-hidden="true">{projectExperienceSummary.description}</p>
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
