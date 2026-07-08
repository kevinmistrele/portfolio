import { useLanguage } from "@/hooks/use-language";

export function Footer() {
  const { translation } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-3 px-[clamp(20px,5vw,64px)] pb-12 pt-8 font-mono text-[13px] text-ghost">
      <span>© {currentYear} Kevin Mistrele</span>
      <span>{translation.footer.tagline}</span>
    </footer>
  );
}
