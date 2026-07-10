import type { Language } from "@/types/language";
import type { Translation } from "@/types/translation";

export const translations: Record<Language, Translation> = {
  en: {
    nav: {
      work: "Work",
      projects: "Projects",
      stack: "Stack",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Front-End Software Engineer",
      statement:
        "I build resilient, high-performance interfaces where UI failures have real consequences.",
      subtitle:
        "4+ years shipping production React, Angular, TypeScript and Node.js — from healthtech platforms supporting thousands of daily medical exams to full-stack products delivered end to end for independent clients.",
      primaryCta: "View work",
      secondaryCta: "Get in touch",
    },
    impact: {
      metrics: [
        {
          target: 4,
          suffix: "+",
          label: "Years of production experience",
          detail: "React, Angular, TypeScript and Node.js — healthtech and independent clients",
          source: "Career",
        },
        {
          target: 97,
          suffix: "%",
          label: "Client onboarding time cut",
          detail: "From 1 month to 1 day via a config-driven multi-tenant architecture",
          source: "Portal Telemedicina",
        },
        {
          target: 80,
          suffix: "%+",
          label: "Failed teleconsultations recovered",
          detail: "Real-time resilience dashboard for video monitoring",
          source: "Portal Telemedicina",
        },
        {
          target: 30,
          suffix: "%",
          label: "Fewer UI bugs",
          detail: "After leading a Design System refactor",
          source: "Portal Telemedicina",
        },
      ],
    },
    work: {
      title: "Professional work",
      subtitle:
        "Selected case studies across healthtech and independent client work — each one a problem, a solution and a measurable result.",
      problemLabel: "Problem —",
      solutionLabel: "Solution —",
      resultLabel: "Result —",
      cases: [
        {
          organization: "Portal Telemedicina",
          period: "2024 — present",
          title: "Multi-tenant, config-driven architecture",
          problem: "Onboarding a new healthcare client took up to a month of custom setup.",
          solution:
            "Designed a configuration-driven multi-tenant architecture that provisions new clients from a single schema.",
          result: "Onboarding time dropped from 1 month to 1 day.",
          stack: ["React", "Next.js", "TypeScript", "Multi-tenant"],
        },
        {
          organization: "Portal Telemedicina",
          period: "2024 — present",
          title: "Serverless file transfer via WebRTC + QR Code",
          problem:
            "Sharing medical files between doctor and patient devices required insecure, server-heavy uploads.",
          solution:
            "Peer-to-peer transfer using WebRTC data channels, paired via QR code, with no file touching a server.",
          result: "Faster, more private sharing with lower infrastructure load.",
          stack: ["WebRTC", "QR Code", "TypeScript", "Node.js"],
        },
        {
          organization: "Portal Telemedicina",
          period: "2024 — present",
          title: "React micro-frontends in a legacy Angular codebase — Gamified Waiting Room",
          problem:
            "Patients dropped off while waiting for consultations in a legacy Angular app resistant to change.",
          solution:
            "Shipped React micro-frontends inside the existing Angular shell to build a gamified waiting experience without a risky rewrite.",
          result: "~20% lower patient drop-off.",
          stack: ["React", "Angular", "Micro-frontends", "TypeScript"],
        },
        {
          organization: "Portal Telemedicina",
          period: "2024 — present",
          title: "Real-time resilience dashboard",
          problem:
            "Support teams had no visibility into failing video consultations as they happened.",
          solution:
            "Built an admin dashboard streaming real-time health signals for every active call, surfacing failures as they occur.",
          result: "80%+ of failed teleconsultations recovered in real time.",
          stack: ["React", "TypeScript", "WebSockets", "Node.js"],
        },
        {
          organization: "Freelance",
          period: "2022 — 2024",
          title: "Legacy refactors with SOLID and Clean Code",
          problem:
            "Long-lived client codebases had accumulated technical debt that made every change slow and risky.",
          solution:
            "Refactored legacy projects applying SOLID principles and Clean Code, with Jest unit tests protecting core business logic.",
          result:
            "Higher maintainability and a significant reduction in technical debt for long-term systems.",
          stack: ["React", "TypeScript", "Jest", "SOLID"],
        },
        {
          organization: "Freelance",
          period: "2022 — 2024",
          title: "End-to-end web apps for diverse clients",
          problem:
            "Small businesses needed complete products — interface, API and database — without a large team.",
          solution:
            "Delivered responsive applications end to end with React, Node.js and PostgreSQL, automating deploys with Docker and CI/CD.",
          result: "Scalable products shipped solo, from database to interface.",
          stack: ["React", "Node.js", "PostgreSQL", "Docker"],
        },
      ],
    },
    projects: {
      title: "Personal projects",
      subtitle: "Independent builds exploring product, architecture and craft outside of work.",
      featuredLabel: "FEATURED",
      repoLabel: "Repo",
      demoLabel: "Demo",
      loading: "Loading projects…",
      entries: {
        "tenant-forge": {
          displayName: "Tenant Forge",
          description:
            "Config-driven multi-tenant architecture: one React codebase serving multiple branded tenants from JSON config — theme, features and forms switch with no rebuild. A simplified, open-source take on the pattern I engineered at Portal Telemedicina, where it cut client onboarding by 97%.",
        },
        "demo-webrtc": {
          displayName: "Dropbeam",
          description:
            "Peer-to-peer file transfer over WebRTC with QR code pairing — files go device-to-device and never touch a server. A simplified, open-source take on the serverless transfer solution I shipped in production.",
        },
        "My-Focus": {
          displayName: "My Focus",
          description:
            "Full-stack productivity app: Pomodoro timer, tasks, habits, goals, mood and notes in one workspace.",
        },
        "finora-financeiro": {
          displayName: "Finora Financeiro",
          description:
            "Personal finance platform: salary planning, expense tracking, price-comparison shopping lists and an installment simulator.",
        },
        "game-wingman-buddy": {
          displayName: "Game Wingman Buddy",
          description:
            "Social matchmaking for League of Legends: rank-based duo queue, matching and real-time chat.",
        },
        "secure-auth-system": {
          displayName: "Secure Auth System",
          description:
            "Full-stack authentication: React 19 frontend with shadcn/ui and Zod, plus an Express + MongoDB API covering registration, login, JWT sessions, email verification and password recovery.",
        },
        "standard-web-seed": {
          displayName: "Standard Web Seed",
          description:
            "Production-ready React + TypeScript boilerplate: 3-layer architecture, automated quality gates and a full testing pyramid.",
        },
      },
    },
    how: {
      title: "How I work",
      subtitle: "The engineering discipline and workflow behind the projects above.",
      items: [
        {
          index: "01",
          title: "Engineering discipline",
          description:
            "Clean code, SOLID principles and WCAG accessibility — non-negotiable in a regulated medical environment.",
        },
        {
          index: "02",
          title: "AI-native workflow",
          description:
            "Custom orchestration with Claude Code and OpenAI Codex for investigation, implementation, automated code review and PR creation.",
        },
        {
          index: "03",
          title: "Tested, shipped, iterated",
          description:
            "Jest, RTL, Vitest and Playwright backing CI/CD pipelines inside Agile/Scrum teams.",
        },
      ],
    },
    stack: {
      title: "Stack",
      groups: [
        {
          name: "Frontend",
          items: ["React", "Angular", "TypeScript", "Next.js", "RxJS", "TailwindCSS", "Radix", "shadcn/ui"],
        },
        {
          name: "Backend",
          items: ["Node.js", "NestJS", "Express", "Prisma", "PostgreSQL", "MongoDB", "Supabase", "Firebase"],
        },
        {
          name: "Quality",
          items: ["Jest", "RTL", "Vitest", "Playwright", "WCAG"],
        },
        {
          name: "Tools",
          items: ["Git", "Docker", "CI/CD", "Vite", "Claude Code", "Codex"],
        },
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          period: "2024 — Present",
          role: "Front-End Software Engineer",
          organization: "Portal Telemedicina",
          description: "Resilient, high-availability interfaces for telemedicine at scale.",
          bullets: [
            "Interfaces supporting thousands of daily medical exams, across Angular and React",
            "Design System refactor with TailwindCSS + TypeScript — 30% fewer UI bugs",
            "WCAG accessibility compliance in a regulated medical environment",
          ],
          highlighted: true,
        },
        {
          period: "2022 — 2024",
          role: "Full-Stack Developer — Freelance",
          organization: "Independent clients",
          description: "End-to-end web applications: architecture, interface, API and database.",
          bullets: [
            "Refactored legacy systems with SOLID and Clean Code, cutting technical debt",
            "Jest unit tests on core business logic; Docker and CI/CD for automated deploys",
            "PostgreSQL modeling and integration between front-end and back-end",
          ],
          highlighted: false,
        },
        {
          period: "2022 — 2025",
          role: "B.Sc. Software Engineering",
          organization: "University of Mogi das Cruzes (UMC)",
          description: "Bachelor of Software Engineering.",
          bullets: [
            "Advanced React Fundamentals — RocketSeat (2025)",
            "International exchange program — Vancouver, Canada (2023)",
          ],
          highlighted: false,
        },
      ],
    },
    contact: {
      heading: "Open to new opportunities",
      subtitle: "Currently exploring senior front-end roles in healthtech and beyond.",
      resumeLabel: "Download resume",
    },
    footer: {
      tagline: "Built with React, shipped with care.",
    },
  },
  pt: {
    nav: {
      work: "Trabalho",
      projects: "Projetos",
      stack: "Stack",
      experience: "Experiência",
      contact: "Contato",
    },
    hero: {
      eyebrow: "Engenheiro de Software Front-End",
      statement:
        "Eu construo interfaces resilientes e de alta performance, onde falhas de UI têm consequências reais.",
      subtitle:
        "4+ anos entregando React, Angular, TypeScript e Node.js em produção — de plataformas de healthtech que sustentam milhares de exames médicos diários a produtos full-stack entregues de ponta a ponta para clientes independentes.",
      primaryCta: "Ver projetos",
      secondaryCta: "Entrar em contato",
    },
    impact: {
      metrics: [
        {
          target: 4,
          suffix: "+",
          label: "Anos de experiência em produção",
          detail: "React, Angular, TypeScript e Node.js — healthtech e clientes independentes",
          source: "Carreira",
        },
        {
          target: 97,
          suffix: "%",
          label: "Redução no onboarding de clientes",
          detail: "De 1 mês para 1 dia via arquitetura multi-tenant baseada em configuração",
          source: "Portal Telemedicina",
        },
        {
          target: 80,
          suffix: "%+",
          label: "Teleconsultas com falha recuperadas",
          detail: "Dashboard de resiliência para monitoramento de vídeo em tempo real",
          source: "Portal Telemedicina",
        },
        {
          target: 30,
          suffix: "%",
          label: "Menos bugs de UI",
          detail: "Após liderar a refatoração do Design System",
          source: "Portal Telemedicina",
        },
      ],
    },
    work: {
      title: "Trabalho profissional",
      subtitle:
        "Estudos de caso selecionados entre healthtech e trabalho para clientes independentes — cada um com problema, solução e resultado mensurável.",
      problemLabel: "Problema —",
      solutionLabel: "Solução —",
      resultLabel: "Resultado —",
      cases: [
        {
          organization: "Portal Telemedicina",
          period: "2024 — atual",
          title: "Arquitetura multi-tenant baseada em configuração",
          problem: "Integrar um novo cliente de saúde levava até um mês de setup manual.",
          solution:
            "Arquitetura multi-tenant orientada a configuração que provisiona novos clientes a partir de um único schema.",
          result: "Tempo de onboarding caiu de 1 mês para 1 dia.",
          stack: ["React", "Next.js", "TypeScript", "Multi-tenant"],
        },
        {
          organization: "Portal Telemedicina",
          period: "2024 — atual",
          title: "Transferência de arquivos serverless via WebRTC + QR Code",
          problem:
            "Compartilhar arquivos médicos entre médico e paciente exigia uploads inseguros e pesados no servidor.",
          solution:
            "Transferência ponto a ponto via WebRTC, pareada por QR Code, sem que o arquivo passe pelo servidor.",
          result: "Compartilhamento mais rápido e privado, com menor carga de infraestrutura.",
          stack: ["WebRTC", "QR Code", "TypeScript", "Node.js"],
        },
        {
          organization: "Portal Telemedicina",
          period: "2024 — atual",
          title: "Micro-frontends React em codebase legado Angular — Sala de Espera Gamificada",
          problem:
            "Pacientes desistiam durante a espera pela consulta em uma aplicação Angular legada, resistente a mudanças.",
          solution:
            "Micro-frontends React dentro do shell Angular existente para criar uma sala de espera gamificada, sem reescrita arriscada.",
          result: "~20% menos desistência de pacientes.",
          stack: ["React", "Angular", "Micro-frontends", "TypeScript"],
        },
        {
          organization: "Portal Telemedicina",
          period: "2024 — atual",
          title: "Dashboard admin de resiliência",
          problem: "O time de suporte não tinha visibilidade sobre teleconsultas falhando em tempo real.",
          solution:
            "Dashboard admin com sinais de saúde em tempo real para cada chamada ativa, expondo falhas assim que ocorrem.",
          result: "Mais de 80% das teleconsultas com falha recuperadas em tempo real.",
          stack: ["React", "TypeScript", "WebSockets", "Node.js"],
        },
        {
          organization: "Freelance",
          period: "2022 — 2024",
          title: "Refatoração de legado com SOLID e Clean Code",
          problem:
            "Codebases antigas de clientes acumulavam dívida técnica que tornava cada mudança lenta e arriscada.",
          solution:
            "Refatoração de projetos legados aplicando SOLID e Clean Code, com testes unitários em Jest protegendo a lógica de negócio.",
          result:
            "Mais manutenibilidade e redução significativa de dívida técnica em sistemas de longo prazo.",
          stack: ["React", "TypeScript", "Jest", "SOLID"],
        },
        {
          organization: "Freelance",
          period: "2022 — 2024",
          title: "Aplicações web ponta a ponta para clientes diversos",
          problem:
            "Pequenos negócios precisavam de produtos completos — interface, API e banco de dados — sem um time grande.",
          solution:
            "Entrega de aplicações responsivas de ponta a ponta com React, Node.js e PostgreSQL, automatizando deploys com Docker e CI/CD.",
          result: "Produtos escaláveis entregues solo, do banco de dados à interface.",
          stack: ["React", "Node.js", "PostgreSQL", "Docker"],
        },
      ],
    },
    projects: {
      title: "Projetos pessoais",
      subtitle: "Projetos independentes explorando produto, arquitetura e ofício fora do trabalho.",
      featuredLabel: "DESTAQUE",
      repoLabel: "Repositório",
      demoLabel: "Demo",
      loading: "Carregando projetos…",
      entries: {
        "tenant-forge": {
          displayName: "Tenant Forge",
          description:
            "Arquitetura multi-tenant orientada a configuração: um único codebase React servindo múltiplos tenants com marcas próprias via config JSON — tema, features e formulários mudam sem rebuild. Versão open-source simplificada do padrão que projetei na Portal Telemedicina, onde reduziu o onboarding de clientes em 97%.",
        },
        "demo-webrtc": {
          displayName: "Dropbeam",
          description:
            "Transferência de arquivos peer-to-peer via WebRTC com pareamento por QR Code — os arquivos vão de dispositivo a dispositivo sem tocar em servidor. Versão open-source simplificada da solução serverless que entreguei em produção.",
        },
        "My-Focus": {
          displayName: "My Focus",
          description:
            "App fullstack de produtividade: Pomodoro, tarefas, hábitos, metas, humor e notas em um só workspace.",
        },
        "finora-financeiro": {
          displayName: "Finora Financeiro",
          description:
            "Plataforma de finanças pessoais: planejamento de salário, gastos, lista de compras com comparação de preço e simulador de parcelas.",
        },
        "game-wingman-buddy": {
          displayName: "Game Wingman Buddy",
          description:
            "Matchmaking social para League of Legends: duo por rank, fila, match e chat em tempo real.",
        },
        "secure-auth-system": {
          displayName: "Secure Auth System",
          description:
            "Autenticação fullstack: frontend React 19 com shadcn/ui e Zod, mais API Express + MongoDB cobrindo cadastro, login, sessões JWT, verificação de email e recuperação de senha.",
        },
        "standard-web-seed": {
          displayName: "Standard Web Seed",
          description:
            "Boilerplate React + TypeScript pronto para produção: arquitetura em 3 camadas, quality gates automatizados e pirâmide de testes completa.",
        },
      },
    },
    how: {
      title: "Como eu trabalho",
      subtitle: "A disciplina de engenharia e o workflow por trás dos projetos acima.",
      items: [
        {
          index: "01",
          title: "Disciplina de engenharia",
          description:
            "Clean code, princípios SOLID e acessibilidade WCAG — inegociáveis em um ambiente médico regulado.",
        },
        {
          index: "02",
          title: "Workflow nativo de IA",
          description:
            "Orquestração customizada com Claude Code e OpenAI Codex para investigação, implementação, code review automatizado e abertura de PRs.",
        },
        {
          index: "03",
          title: "Testado, entregue, iterado",
          description:
            "Jest, RTL, Vitest e Playwright sustentando pipelines de CI/CD em times Agile/Scrum.",
        },
      ],
    },
    stack: {
      title: "Stack",
      groups: [
        {
          name: "Frontend",
          items: ["React", "Angular", "TypeScript", "Next.js", "RxJS", "TailwindCSS", "Radix", "shadcn/ui"],
        },
        {
          name: "Backend",
          items: ["Node.js", "NestJS", "Express", "Prisma", "PostgreSQL", "MongoDB", "Supabase", "Firebase"],
        },
        {
          name: "Qualidade",
          items: ["Jest", "RTL", "Vitest", "Playwright", "WCAG"],
        },
        {
          name: "Ferramentas",
          items: ["Git", "Docker", "CI/CD", "Vite", "Claude Code", "Codex"],
        },
      ],
    },
    experience: {
      title: "Experiência",
      items: [
        {
          period: "2024 — atual",
          role: "Engenheiro de Software Front-End",
          organization: "Portal Telemedicina",
          description: "Interfaces resilientes e de alta disponibilidade para telemedicina em escala.",
          bullets: [
            "Interfaces que sustentam milhares de exames médicos diários, em Angular e React",
            "Refatoração do Design System com TailwindCSS + TypeScript — 30% menos bugs de UI",
            "Conformidade de acessibilidade WCAG em ambiente médico regulado",
          ],
          highlighted: true,
        },
        {
          period: "2022 — 2024",
          role: "Desenvolvedor Full-Stack — Freelance",
          organization: "Clientes independentes",
          description: "Aplicações web de ponta a ponta: arquitetura, interface, API e banco de dados.",
          bullets: [
            "Refatoração de sistemas legados com SOLID e Clean Code, reduzindo dívida técnica",
            "Testes unitários com Jest na lógica de negócio; Docker e CI/CD para deploys automatizados",
            "Modelagem PostgreSQL e integração entre front-end e back-end",
          ],
          highlighted: false,
        },
        {
          period: "2022 — 2025",
          role: "Bacharelado em Engenharia de Software",
          organization: "Universidade de Mogi das Cruzes (UMC)",
          description: "Bacharelado em Engenharia de Software.",
          bullets: [
            "Advanced React Fundamentals — RocketSeat (2025)",
            "Intercâmbio internacional — Vancouver, Canadá (2023)",
          ],
          highlighted: false,
        },
      ],
    },
    contact: {
      heading: "Aberto a novas oportunidades",
      subtitle: "Buscando atualmente posições sênior de front-end em healthtech e além.",
      resumeLabel: "Baixar currículo",
    },
    footer: {
      tagline: "Construído com React, entregue com cuidado.",
    },
  },
};
