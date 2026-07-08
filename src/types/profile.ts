import type { Language } from "@/types/language";

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export type ResumeFiles = Record<Language, string>;
