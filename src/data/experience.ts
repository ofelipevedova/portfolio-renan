export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string;
  marker?: "active";
  contract?: boolean;
};

export const experiences: Experience[] = [
  {
    company: "MJV Technology & Innovation",
    role: "Freelance Product Designer",
    period: "Ago 2026",
    description:
      "No time de produto, desenho fluxos e conduzo estudos para transformar jornadas complexas em experiências intuitivas. Também apoio a manutenção do design system e a integração de IA ao fluxo de entregas, além de fazer o handoff diretamente com as equipes de desenvolvimento do cliente.",
    marker: "active",
    contract: true,
  },
  {
    company: "VulpiStudio",
    role: "Product Designer · Produto",
    period: "All time",
    description:
      "Meu estúdio para projetos B2B, SaaS e sistemas corporativos. Atuo da descoberta do problema à implementação, com pesquisa, arquitetura da informação, interfaces e design systems.",
  },
  {
    company: "Acehub",
    role: "Product Designer · Design System e Discovery",
    period: "Set 2025 — mai 2026",
    description:
      "Estruturei o Design System Acehub Elevate e ajudei a conectar os produtos web e mobile por meio de componentes, padrões e documentação para design e engenharia.",
  },
  {
    company: "DBC Company",
    role: "Product Designer · Discovery",
    period: "Jan 2024 — dez 2024",
    description:
      "Atuei em produtos financeiros e jurídicos. Conduzi discovery e pesquisa, redesenhei fluxos de assinatura eletrônica e projetei uma plataforma de análise de crédito com apoio de IA.",
  },
  {
    company: "Manabi Tech",
    role: "Sênior UX/UI Designer · Design System e UI",
    period: "Mai 2023 — dez 2023",
    description:
      "Defini arquitetura, fluxos, interfaces e design system para a Trustech, plataforma SaaS B2B de gestão de recursos humanos, em parceria com engenharia.",
    contract: true,
  },
  {
    company: "Guia Moto",
    role: "Sênior UX/UI Designer · Mobile MVP",
    period: "Mai 2023 — dez 2023",
    description:
      "Redesenhei funcionalidades dos aplicativos iOS e Android e estruturei o design system para dar consistência aos componentes e acelerar novas entregas.",
    contract: true,
  },
  {
    company: "GH Brantech",
    role: "Pleno UX/UI Designer · Discovery e Interface",
    period: "Jan 2021 — mai 2023",
    description:
      "Evoluí módulos do produto educacional Edusfera com pesquisa, testes de usabilidade e desenho de interfaces. Fiz o handoff e a homologação junto a engenharia e stakeholders.",
  },
];
