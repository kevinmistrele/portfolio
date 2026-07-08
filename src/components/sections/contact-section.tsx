import { Reveal } from "@/components/ui/reveal";
import { resumeFiles } from "@/data/profile";
import { useLanguage } from "@/hooks/use-language";

export function ContactSection() {
  const { language, translation } = useLanguage();
  const resumeUrl = resumeFiles[language];

  return (
    <Reveal
      id="contact"
      className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,64px)] py-[clamp(60px,10vw,120px)]"
    >
      <div className="flex flex-col items-center gap-5 rounded-3xl border border-accent/30 bg-gradient-to-br from-glow/40 to-panel/60 p-[clamp(36px,6vw,64px)] text-center">
        <div className="h-2.5 w-2.5 animate-pulse-dot rounded-full bg-accent" />
        <h2 className="m-0 max-w-[16ch] font-display text-[clamp(28px,4.5vw,46px)] font-bold tracking-[-0.02em]">
          {translation.contact.heading}
        </h2>
        <p className="m-0 max-w-[48ch] text-base text-muted">{translation.contact.subtitle}</p>

        <div className="mt-4 flex flex-wrap justify-center gap-3.5">
          <a
            href="mailto:kevintavaresmistrele@gmail.com"
            className="rounded-lg bg-accent px-7 py-3.5 text-[15px] font-semibold text-night no-underline"
          >
            kevintavaresmistrele@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/kevinmistrele/"
            target="_blank"
            rel="noopener"
            className="rounded-lg border border-edge/50 bg-transparent px-7 py-3.5 text-[15px] font-semibold text-ink no-underline"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/kevinmistrele"
            target="_blank"
            rel="noopener"
            className="rounded-lg border border-edge/50 bg-transparent px-7 py-3.5 text-[15px] font-semibold text-ink no-underline"
          >
            GitHub
          </a>
          <a
            href={resumeUrl}
            download
            className="rounded-lg border border-dashed border-edge/50 bg-transparent px-7 py-3.5 text-[15px] font-semibold text-muted no-underline"
          >
            {translation.contact.resumeLabel}
          </a>
        </div>
      </div>
    </Reveal>
  );
}
