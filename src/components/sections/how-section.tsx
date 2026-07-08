import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLanguage } from "@/hooks/use-language";

export function HowSection() {
  const { translation } = useLanguage();

  return (
    <Reveal className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,64px)] py-[clamp(40px,6vw,64px)]">
      <SectionHeading index="03" title={translation.how.title} subtitle={translation.how.subtitle} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
        {translation.how.items.map((item) => (
          <div key={item.index} className="rounded-2xl border border-line/40 bg-panel/50 p-7">
            <div className="mb-3.5 font-mono text-xs text-accent">{item.index}</div>
            <h3 className="m-0 mb-2.5 font-display text-lg font-semibold">{item.title}</h3>
            <p className="m-0 text-sm leading-[1.65] text-muted">{item.description}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
