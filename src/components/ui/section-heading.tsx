interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <>
      <div className="mb-2 flex items-baseline gap-3.5">
        <span className="font-mono text-[13px] text-accent">{index}</span>
        <h2 className="m-0 font-display text-[clamp(26px,3.4vw,38px)] font-semibold tracking-[-0.02em]">
          {title}
        </h2>
      </div>
      {subtitle ? <p className="m-0 mb-10 max-w-[60ch] text-[15px] text-faint">{subtitle}</p> : null}
    </>
  );
}
