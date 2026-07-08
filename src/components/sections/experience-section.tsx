import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/hooks/use-language";

export function ExperienceSection() {
  const { translation } = useLanguage();

  return (
    <Reveal
      id="experience"
      className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,64px)] py-[clamp(40px,6vw,64px)]"
    >
      <div className="mb-10 flex items-baseline gap-3.5">
        <span className="font-mono text-[13px] text-accent">05</span>
        <h2 className="m-0 font-display text-[clamp(26px,3.4vw,38px)] font-semibold tracking-[-0.02em]">
          {translation.experience.title}
        </h2>
      </div>
      <div className="ml-1.5 flex flex-col border-l-2 border-line/50">
        {translation.experience.items.map((entry) => (
          <div key={entry.role} className="relative pb-10 pl-8">
            <div
              className={`absolute -left-[7px] top-0.5 h-3 w-3 rounded-full shadow-[0_0_0_4px_var(--color-header)] ${
                entry.highlighted ? "bg-accent" : "bg-edge"
              }`}
            />
            <div className="mb-1.5 font-mono text-[12.5px] text-accent">{entry.period}</div>
            <h3 className="m-0 mb-1 font-display text-[19px] font-semibold">{entry.role}</h3>
            <div className="mb-2.5 text-sm font-medium text-muted">{entry.organization}</div>
            <p className="m-0 max-w-[60ch] text-sm leading-relaxed text-faint">{entry.description}</p>
            <ul className="mb-0 mt-3 flex list-disc flex-col gap-1.5 pl-[18px]">
              {entry.bullets.map((bullet) => (
                <li key={bullet} className="max-w-[60ch] text-[13.5px] leading-[1.55] text-muted">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
