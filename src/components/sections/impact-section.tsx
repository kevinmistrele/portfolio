import { useRef } from "react";
import { useInView } from "framer-motion";
import type { ImpactMetric } from "@/types/metric";
import { Reveal } from "@/components/ui/reveal";
import { useCountUp } from "@/hooks/use-count-up";
import { useLanguage } from "@/hooks/use-language";

interface MetricCardProps {
  metric: ImpactMetric;
  isActive: boolean;
}

function MetricCard({ metric, isActive }: MetricCardProps) {
  const value = useCountUp(metric.target, isActive);

  return (
    <div className="bg-panel/90 px-6 py-7">
      <div className="mb-2 font-display text-[clamp(32px,4vw,44px)] font-bold text-ink">
        {value}
        {metric.suffix}
      </div>
      <div className="mb-1.5 text-sm font-semibold text-bright">{metric.label}</div>
      <div className="text-[13px] leading-normal text-dim">{metric.detail}</div>
      <div className="mt-3 font-mono text-[11px] tracking-[0.04em] text-ghost">{metric.source}</div>
    </div>
  );
}

export function ImpactSection() {
  const { translation } = useLanguage();
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, amount: 0.2 });

  return (
    <Reveal className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,64px)] pb-[clamp(48px,8vw,96px)]">
      <div
        ref={gridRef}
        className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-px overflow-hidden rounded-2xl border border-line/35 bg-line/35"
      >
        {translation.impact.metrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} isActive={isInView} />
        ))}
      </div>
    </Reveal>
  );
}
