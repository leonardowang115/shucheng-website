"use client";

import { useState } from "react";
import Link from "next/link";
import {
  compactExperienceDisclaimer,
  projectCases,
} from "@/content/featured-case";

export function FeaturedCaseCard() {
  const publishedCases = projectCases.filter((project) => project.published);
  const [selectedId, setSelectedId] = useState(publishedCases[0]?.id);
  const selectedProject =
    publishedCases.find((project) => project.id === selectedId) ?? publishedCases[0];

  if (!selectedProject) return null;

  const previewCapabilities =
    selectedProject.previewCapabilities ?? selectedProject.capabilities;

  return (
    <article className="featured-case" aria-labelledby="featured-case-title">
      <div className="featured-case-top">
        <span id="featured-case-title">核心团队真实项目经验</span>
        <Link href="/experience">查看全部项目 →</Link>
      </div>

      <div className="featured-case-overview">
        <strong><em>{publishedCases.length}</em>个真实企业项目</strong>
        <p>覆盖医药、新能源、金属、化工、大宗物料、制造、物流和航空快递等行业场景。</p>
        <p>涉及园区物流、订单与仓储协同、运输调度、费用管理、称重监管、移动作业和多系统连接。</p>
      </div>

      <div className="featured-case-index" aria-label="选择项目经验">
        {publishedCases.map((project) => (
          <button
            type="button"
            key={project.id}
            aria-pressed={project.id === selectedProject.id}
            aria-controls="featured-case-preview"
            onClick={() => setSelectedId(project.id)}
          >
            <span>{project.number} {project.industry}</span>
            <strong>{project.shortTitle}</strong>
          </button>
        ))}
      </div>

      <div
        className="featured-case-preview"
        id="featured-case-preview"
        aria-live="polite"
      >
        <h2>{selectedProject.title}</h2>
        <p>{selectedProject.shortSummary}</p>
        <ul className="featured-case-preview-tags" aria-label="项目能力">
          {previewCapabilities.slice(0, 4).map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
        {selectedProject.previewFacts?.length ? (
          <ul className="featured-case-preview-facts" aria-label="已确认项目事实">
            {selectedProject.previewFacts.slice(0, 4).map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        ) : null}
        <Link href={`/experience#${selectedProject.id}`}>
          查看该项目经验 →
        </Link>
      </div>

      <p className="featured-case-disclaimer">{compactExperienceDisclaimer}</p>
    </article>
  );
}
