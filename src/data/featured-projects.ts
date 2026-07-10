import type { Project } from "@/types/project";

export const featuredProjectNames: string[] = [
  "tenant-forge",
  "demo-webrtc",
  "frontend-agent-base",
  "finora-financeiro",
  "game-wingman-buddy",
  "My-Focus",
  "secure-auth-system",
  "standard-web-seed",
];

export const fallbackProjects: Project[] = [
  {
    id: 100,
    name: "tenant-forge",
    description:
      "Config-driven multi-tenant architecture: one React codebase serving multiple branded tenants from normalized JSON config — theme, features, forms and content switch without a rebuild.",
    language: "TypeScript",
    topics: ["react", "typescript", "multi-tenant", "architecture"],
    stars: 0,
    repositoryUrl: "https://github.com/kevinmistrele/tenant-forge",
    homepageUrl: null,
    updatedAt: new Date().toISOString(),
    featured: true,
  },
  {
    id: 101,
    name: "demo-webrtc",
    description:
      "Dropbeam — peer-to-peer file transfer over WebRTC with QR code pairing. Files go device-to-device and never touch a server; only signaling metadata passes through a minimal relay.",
    language: "TypeScript",
    topics: ["webrtc", "react", "p2p", "typescript"],
    stars: 0,
    repositoryUrl: "https://github.com/kevinmistrele/demo-webrtc",
    homepageUrl: null,
    updatedAt: new Date().toISOString(),
    featured: true,
  },
  {
    id: 0,
    name: "frontend-agent-base",
    description:
      "React + TypeScript base engineered for AI-agent collaboration: feature-based architecture with lint-enforced boundaries, agent workflow docs (AGENTS.md), per-feature i18n, feature flags, opt-in recipes, and full CI quality gates.",
    language: "TypeScript",
    topics: ["react", "typescript", "ai-agents", "architecture"],
    stars: 0,
    repositoryUrl: "https://github.com/kevinmistrele/frontend-agent-base",
    homepageUrl: null,
    updatedAt: new Date().toISOString(),
    featured: true,
  },
  {
    id: 1,
    name: "finora-financeiro",
    description:
      "Personal finance platform with salary planning, expense tracking, shopping list with best-price comparison, and installment simulator. Built with React, Firebase, and NestJS.",
    language: "TypeScript",
    topics: ["react", "typescript", "firebase", "nestjs"],
    stars: 0,
    repositoryUrl: "https://github.com/kevinmistrele/finora-financeiro",
    homepageUrl: "https://finora-financeiro.web.app/",
    updatedAt: new Date().toISOString(),
    featured: true,
  },
  {
    id: 2,
    name: "game-wingman-buddy",
    description:
      "Social matchmaking platform for League of Legends players. Find a compatible duo by rank, join the queue, accept the match, and play together with real-time chat via Supabase.",
    language: "TypeScript",
    topics: ["react", "supabase", "matchmaking", "realtime"],
    stars: 0,
    repositoryUrl: "https://github.com/kevinmistrele/game-wingman-buddy",
    homepageUrl: null,
    updatedAt: new Date().toISOString(),
    featured: true,
  },
  {
    id: 3,
    name: "My-Focus",
    description:
      "Fullstack productivity app with Pomodoro, task lists, habit tracker, goals, mood log, and notes. Built as an npm monorepo with React frontend and Express + Prisma + PostgreSQL backend.",
    language: "TypeScript",
    topics: ["react", "express", "prisma", "monorepo"],
    stars: 0,
    repositoryUrl: "https://github.com/kevinmistrele/My-Focus",
    homepageUrl: null,
    updatedAt: new Date().toISOString(),
    featured: true,
  },
  {
    id: 4,
    name: "secure-auth-system",
    description:
      "Full-stack authentication system: React 19 frontend with shadcn/ui and Zod, plus an Express + MongoDB REST API covering registration, login, JWT sessions, email verification, and password recovery.",
    language: "TypeScript",
    topics: ["react", "express", "mongodb", "jwt", "zod"],
    stars: 0,
    repositoryUrl: "https://github.com/kevinmistrele/secure-auth-system",
    homepageUrl: null,
    updatedAt: new Date().toISOString(),
    featured: true,
  },
  {
    id: 5,
    name: "standard-web-seed",
    description:
      "Production-ready React + TypeScript boilerplate with 3-layer architecture, automated quality gates (Husky, lint-staged), and a complete testing pyramid (Vitest + Playwright).",
    language: "TypeScript",
    topics: ["react", "typescript", "boilerplate", "playwright"],
    stars: 0,
    repositoryUrl: "https://github.com/kevinmistrele/standard-web-seed",
    homepageUrl: null,
    updatedAt: new Date().toISOString(),
    featured: true,
  },
];
