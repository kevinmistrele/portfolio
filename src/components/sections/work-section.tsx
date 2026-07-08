import type { CaseStudy } from "@/types/case-study";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/hooks/use-language";

interface CaseCardProps {
  caseStudy: CaseStudy;
  problemLabel: string;
  solutionLabel: string;
  resultLabel: string;
}

function CaseCard({ caseStudy, problemLabel, solutionLabel, resultLabel }: CaseCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-[18px] border border-accent/25 bg-gradient-to-br from-glow/50 to-panel/60 p-[30px] backdrop-blur-md">
      <div className="flex items-center justify-between gap-2.5">
        <span className="font-mono text-[11px] tracking-[0.05em] text-accent">
          {caseStudy.organization}
        </span>
        <span className="font-mono text-[11px] text-ghost">{caseStudy.period}</span>
      </div>
      <h3 className="m-0 font-display text-[19px] font-semibold tracking-[-0.01em]">
        {caseStudy.title}
      </h3>
      <div className="flex flex-col gap-2.5 text-sm leading-relaxed">
        <p className="m-0">
          <span className="font-semibold text-accent">{problemLabel}</span>{" "}
          <span className="text-body">{caseStudy.problem}</span>
        </p>
        <p className="m-0">
          <span className="font-semibold text-accent">{solutionLabel}</span>{" "}
          <span className="text-body">{caseStudy.solution}</span>
        </p>
        <p className="m-0">
          <span className="font-semibold text-accent">{resultLabel}</span>{" "}
          <span className="font-medium text-ink">{caseStudy.result}</span>
        </p>
      </div>
      <div className="mt-auto flex flex-wrap gap-2 pt-1.5">
        {caseStudy.stack.map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-edge/40 bg-line/50 px-2.5 py-[5px] font-mono text-[11.5px] text-soft"
          >
            {technology}
          </span>
        ))}
      </div>
    </div>
  );
}

export function WorkSection() {
  const { translation } = useLanguage();

  return (
    <Reveal
      id="work"
      className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,64px)] py-[clamp(40px,6vw,64px)]"
    >
      <SectionHeading index="01" title={translation.work.title} subtitle={translation.work.subtitle} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-5">
        {translation.work.cases.map((caseStudy) => (
          <CaseCard
            key={caseStudy.title}
            caseStudy={caseStudy}
            problemLabel={translation.work.problemLabel}
            solutionLabel={translation.work.solutionLabel}
            resultLabel={translation.work.resultLabel}
          />
        ))}
      </div>
    </Reveal>
  );
}
