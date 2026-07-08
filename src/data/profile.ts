import type { ContactLink, ResumeFiles } from "@/types/profile";

export const githubUsername = "kevinmistrele";

export const contactLinks: ContactLink[] = [
  {
    label: "GitHub",
    value: "github.com/kevinmistrele",
    href: "https://github.com/kevinmistrele",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/kevinmistrele",
    href: "https://www.linkedin.com/in/kevinmistrele/",
  },
  {
    label: "Email",
    value: "kevintavaresmistrele@gmail.com",
    href: "mailto:kevintavaresmistrele@gmail.com",
  },
];

export const resumeFiles: ResumeFiles = {
  en: "./resume/Kevin-Mistrele-Resume-EN.pdf",
  pt: "./resume/Kevin-Mistrele-Curriculo-PT.pdf",
};
