import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/hooks/use-language";

export function StackSection() {
  const { translation } = useLanguage();

  return (
    <Reveal
      id="stack"
      className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,64px)] py-[clamp(40px,6vw,64px)]"
    >
      <div className="mb-10 flex items-baseline gap-3.5">
        <span className="font-mono text-[13px] text-accent">04</span>
        <h2 className="m-0 font-display text-[clamp(26px,3.4vw,38px)] font-semibold tracking-[-0.02em]">
          {translation.stack.title}
        </h2>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-7">
        {translation.stack.groups.map((group) => (
          <div key={group.name}>
            <div className="mb-3.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-dim">
              {group.name}
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-chip-strong/50 bg-panel-strong/70 px-3 py-[7px] font-mono text-[12.5px] text-bright"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
