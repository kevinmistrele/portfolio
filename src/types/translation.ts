import type { CaseStudy } from "@/types/case-study";
import type { Experience } from "@/types/experience";
import type { ImpactMetric } from "@/types/metric";
import type { StackGroup } from "@/types/stack-group";

export interface ProjectCopy {
  displayName: string;
  description: string;
}

export interface HowItem {
  index: string;
  title: string;
  description: string;
}

export interface Translation {
  nav: {
    work: string;
    projects: string;
    stack: string;
    experience: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    statement: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  impact: {
    metrics: ImpactMetric[];
  };
  work: {
    title: string;
    subtitle: string;
    problemLabel: string;
    solutionLabel: string;
    resultLabel: string;
    cases: CaseStudy[];
  };
  projects: {
    title: string;
    subtitle: string;
    featuredLabel: string;
    repoLabel: string;
    demoLabel: string;
    loading: string;
    entries: Record<string, ProjectCopy>;
  };
  how: {
    title: string;
    subtitle: string;
    items: HowItem[];
  };
  stack: {
    title: string;
    groups: StackGroup[];
  };
  experience: {
    title: string;
    items: Experience[];
  };
  contact: {
    heading: string;
    subtitle: string;
    resumeLabel: string;
  };
  footer: {
    tagline: string;
  };
}
