import Link from "next/link";
import {
  compactExperienceDisclaimer,
  featuredProjectCase,
} from "@/content/featured-case";

export function FeaturedCaseCard() {
  const project = featuredProjectCase;
  if (!project.published) return null;

  return (
    <article className="featured-case" aria-labelledby="featured-case-heading">
      <div className="featured-case-top">
        <span>核心团队真实项目经验</span>
        <Link href="/experience">查看完整项目经验</Link>
      </div>
      <div className="featured-case-intro">
        <span>{project.clientLabel}</span>
        <h2 id="featured-case-heading">{project.title}</h2>
        <div className="featured-case-meta">
          {[
            project.industry,
            project.role,
            project.period ? `${project.period}上线` : undefined,
            project.metrics?.find((metric) => metric.label === "项目状态")?.value,
          ]
            .filter(Boolean)
            .map((item) => <span key={item}>{item}</span>)}
        </div>
        <p>{project.summary}</p>
      </div>
      <div className="featured-case-capabilities">
        {project.solutions?.slice(0, 4).map((solution) => (
          <section key={solution.title}>
            <h3>{solution.shortTitle ?? solution.title}</h3>
            <p>{solution.homeDescription ?? solution.description}</p>
          </section>
        ))}
      </div>
      <div className="featured-case-metrics">
        {project.metrics?.map((metric) => (
          <div key={metric.value}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>
      <div className="featured-case-result">
        <span>项目结果</span>
        <p>{project.compactResult}</p>
      </div>
      <p className="featured-case-disclaimer">{compactExperienceDisclaimer}</p>
    </article>
  );
}
