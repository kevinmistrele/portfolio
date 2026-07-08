import type { Language } from "@/types/language";
import { useLanguage } from "@/hooks/use-language";

const options: Language[] = ["en", "pt"];

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-edge/40 p-[3px] font-mono text-xs"
      role="group"
      aria-label="Language"
    >
      {options.map(function renderOption(option) {
        const isActive = option === language;

        return (
          <button
            key={option}
            type="button"
            onClick={() => setLanguage(option)}
            aria-pressed={isActive}
            className={
              isActive
                ? "cursor-pointer rounded-full bg-accent px-3 py-1.5 font-medium text-night"
                : "cursor-pointer rounded-full bg-transparent px-3 py-1.5 font-medium text-muted"
            }
          >
            {option.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
