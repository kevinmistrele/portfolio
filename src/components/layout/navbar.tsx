import { useState } from "react";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useLanguage } from "@/hooks/use-language";

interface NavItem {
  href: string;
  label: string;
}

export function Navbar() {
  const { translation } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { href: "#work", label: translation.nav.work },
    { href: "#projects", label: translation.nav.projects },
    { href: "#stack", label: translation.nav.stack },
    { href: "#experience", label: translation.nav.experience },
    { href: "#contact", label: translation.nav.contact },
  ];

  function toggleMobileMenu() {
    setIsMobileMenuOpen((open) => !open);
  }

  function closeMobileMenu() {
    setIsMobileMenuOpen(false);
  }

  return (
    <>
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-edge/25 bg-header/70 px-[clamp(20px,5vw,64px)] py-[18px] backdrop-blur-xl">
        <a
          href="#top"
          className="font-display text-[19px] font-bold tracking-[-0.02em] text-ink no-underline"
        >
          KM<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium nav:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-soft no-underline transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3.5">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
            className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-lg border border-edge/40 bg-transparent text-lg text-ink nav:hidden"
          >
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {isMobileMenuOpen ? (
        <div className="sticky top-[73px] z-40 flex flex-col gap-1 border-b border-edge/25 bg-header/95 px-[clamp(20px,5vw,64px)] pb-5 pt-3 backdrop-blur-xl nav:hidden">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMobileMenu}
              className={
                index === navItems.length - 1
                  ? "px-1 py-3 text-base text-bright no-underline"
                  : "border-b border-line/40 px-1 py-3 text-base text-bright no-underline"
              }
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </>
  );
}
