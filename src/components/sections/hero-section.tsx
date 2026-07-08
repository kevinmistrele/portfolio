import { contactLinks } from "@/data/profile";
import { useLanguage } from "@/hooks/use-language";

export function HeroSection() {
  const { translation } = useLanguage();

  return (
    <section className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,64px)] pb-[clamp(48px,8vw,96px)] pt-[clamp(64px,12vw,140px)]">
      <p className="m-0 mb-5 font-mono text-[13px] uppercase tracking-[0.08em] text-accent">
        {translation.hero.eyebrow}
      </p>
      <h1 className="m-0 mb-7 max-w-[14ch] font-display text-[clamp(40px,8vw,88px)] font-bold leading-[1.02] tracking-[-0.03em]">
        Kevin Mistrele
      </h1>
      <p className="m-0 mb-[22px] max-w-[22ch] text-[clamp(20px,2.6vw,30px)] font-medium leading-[1.35] text-ink">
        {translation.hero.statement}
      </p>
      <p className="m-0 mb-10 max-w-[60ch] text-base leading-[1.7] text-muted">
        {translation.hero.subtitle}
      </p>

      <div className="mb-11 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="rounded-lg bg-accent px-7 py-3.5 text-[15px] font-semibold text-night no-underline transition-transform hover:-translate-y-0.5"
        >
          {translation.hero.primaryCta}
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-edge/50 bg-transparent px-7 py-3.5 text-[15px] font-semibold text-ink no-underline"
        >
          {translation.hero.secondaryCta}
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-6 font-mono text-[13px] text-faint">
        {contactLinks.map((link, index) => (
          <span key={link.href} className="flex items-center gap-6">
            <a
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener" : undefined}
              className="text-inherit no-underline"
            >
              {link.value}
            </a>
            {index < contactLinks.length - 1 ? <span className="opacity-30">/</span> : null}
          </span>
        ))}
      </div>
    </section>
  );
}
