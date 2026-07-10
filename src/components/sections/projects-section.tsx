import type { Project } from "@/types/project";
import type { ProjectCopy } from "@/types/translation";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/hooks/use-language";
import { useProjects } from "@/hooks/use-projects";

const displayOrder = [
  "tenant-forge",
  "demo-webrtc",
  "frontend-agent-base",
  "finora-financeiro",
  "My-Focus",
  "game-wingman-buddy",
  "secure-auth-system",
  "standard-web-seed",
];

const MAX_VISIBLE_TOPICS = 5;

interface ProjectCardProps {
  project: Project;
  copy: ProjectCopy | undefined;
  isSpotlight: boolean;
  spanClass: string;
  featuredLabel: string;
  repoLabel: string;
  demoLabel: string;
}

function sortByDisplayOrder(first: Project, second: Project): number {
  return displayOrder.indexOf(first.name) - displayOrder.indexOf(second.name);
}

function ProjectCard({
  project,
  copy,
  isSpotlight,
  spanClass,
  featuredLabel,
  repoLabel,
  demoLabel,
}: ProjectCardProps) {
  const name = copy?.displayName ?? project.name;
  const description = copy?.description ?? project.description;
  const topics = project.topics.slice(0, MAX_VISIBLE_TOPICS);

  return (
    <div
      className={`flex flex-col gap-3.5 rounded-2xl border border-line/40 bg-panel-soft/55 backdrop-blur-sm transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/40 ${
        isSpotlight ? "p-[34px]" : "p-[26px]"
      } ${spanClass}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3
          className={`m-0 font-display font-semibold ${isSpotlight ? "text-[22px]" : "text-[17px]"}`}
        >
          {name}
        </h3>
        {isSpotlight ? (
          <span className="whitespace-nowrap rounded-full border border-accent/40 px-2 py-[3px] font-mono text-[10.5px] tracking-[0.05em] text-accent">
            {featuredLabel}
          </span>
        ) : null}
      </div>
      <p className="m-0 grow text-sm leading-relaxed text-muted">{description}</p>
      <div className="flex flex-wrap gap-[7px]">
        {topics.map((topic) => (
          <span
            key={topic}
            className="rounded-md border border-chip-strong/50 bg-chip/60 px-[9px] py-1 font-mono text-[11px] text-body"
          >
            {topic}
          </span>
        ))}
      </div>
      <div className="mt-1 flex gap-5 border-t border-line/35 pt-1.5">
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener"
          className="flex items-center gap-1.5 text-[13px] font-semibold text-ink no-underline"
        >
          {repoLabel} →
        </a>
        {project.homepageUrl ? (
          <a
            href={project.homepageUrl}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-1.5 text-[13px] font-semibold text-accent no-underline"
          >
            {demoLabel} →
          </a>
        ) : null}
      </div>
    </div>
  );
}

function getSpanClass(position: number, totalProjects: number): string {
  const isSpotlight = position < 2;

  if (isSpotlight) {
    return "nav:col-span-3";
  }

  const isLastAlone = position === totalProjects - 1 && (totalProjects - 2) % 3 === 1;

  return isLastAlone ? "nav:col-span-6" : "nav:col-span-2";
}

export function ProjectsSection() {
  const { translation } = useLanguage();
  const { projects, status } = useProjects();

  const featuredProjects = projects.filter((project) => project.featured).sort(sortByDisplayOrder);
  const isLoading = status === "loading";

  return (
    <Reveal
      id="projects"
      className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,64px)] py-[clamp(40px,6vw,64px)]"
    >
      <SectionHeading
        index="02"
        title={translation.projects.title}
        subtitle={translation.projects.subtitle}
      />
      {isLoading ? (
        <p className="m-0 font-mono text-[13px] text-dim">{translation.projects.loading}</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 nav:grid-cols-6">
          {featuredProjects.map((project, position) => (
            <ProjectCard
              key={project.id}
              project={project}
              copy={translation.projects.entries[project.name]}
              isSpotlight={position < 2}
              spanClass={getSpanClass(position, featuredProjects.length)}
              featuredLabel={translation.projects.featuredLabel}
              repoLabel={translation.projects.repoLabel}
              demoLabel={translation.projects.demoLabel}
            />
          ))}
        </div>
      )}
    </Reveal>
  );
}
