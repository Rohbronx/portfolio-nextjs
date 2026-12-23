export const profile = {
  name: "Rodrigo Lopes da Silva",
  role: "Desenvolvedor Mobile e Web",
  location: "São Paulo, Brasil — trabalho remoto",
  summary:
    "Desenvolvedor com experiência profissional em aplicações Android, iOS e Web na Silicon Village (2023–2024), com integração front-end/back-end e Firebase. Trajetória complementar em consultoria Oracle HCM Cloud e suporte/infraestrutura de TI, com foco atual em oportunidades remotas de programação.",
  links: {
    github: "https://github.com/Rohbronx",
    linkedin: "https://www.linkedin.com/in/rodrigo-lopes-da-silva-12751380",
  },
};

export const skillGroups: { title: string; items: string[] }[] = [
  { title: "Web", items: ["HTML", "CSS", "JavaScript", "Next.js", "GraphQL"] },
  { title: "Mobile", items: ["Android", "iOS"] },
  { title: "Serviços", items: ["Firebase"] },
  {
    title: "Conhecimentos básicos",
    items: ["React", "React Native", "TypeScript"],
  },
  {
    title: "Outras experiências",
    items: [
      "Oracle HCM Cloud",
      "Windows Server",
      "Active Directory",
      "Microsoft Azure",
    ],
  },
];

export const experience: {
  company: string;
  role: string;
  period: string;
  description: string;
}[] = [
  {
    company: "Silicon Village",
    role: "Desenvolvedor Mobile e Web",
    period: "nov/2023 – set/2024",
    description:
      "Desenvolvimento de aplicações Android, iOS e Web, com integração front-end, back-end e Firebase.",
  },
  {
    company: "Stratview Brasil / Moot Consulting",
    role: "Consultor Funcional / Trainee Oracle HCM Cloud",
    period: "jun/2021 – mai/2023",
    description:
      "Implementação e configuração funcional de módulos Oracle HCM Cloud, incluindo Onboarding e Pré-Onboarding.",
  },
  {
    company: "Hospital São Luiz (via Hexa IT) / AIMA Brasil",
    role: "Analista de Suporte",
    period: "fev/2025 – mar/2026",
    description:
      "Suporte técnico presencial e remoto a usuários em ambientes hospitalar e corporativo: hardware, software, redes e periféricos.",
  },
];

export const projects: {
  name: string;
  description: string;
  stack: string[];
  href: string;
}[] = [
  {
    name: "portfolio-nextjs",
    description:
      "Este site de portfólio, construído com Next.js (App Router) e TypeScript. Projeto de portfólio.",
    stack: ["Next.js", "TypeScript", "React"],
    href: "https://github.com/Rohbronx/portfolio-nextjs",
  },
  {
    name: "app-react-native",
    description:
      "Aplicativo de tarefas em React Native + TypeScript (Expo), com estado local: adicionar, concluir e excluir tarefas. Projeto de portfólio.",
    stack: ["React Native", "TypeScript", "Expo"],
    href: "https://github.com/Rohbronx/app-react-native",
  },
];

export const education: string[] = [
  "Engenharia da Computação — Anhembi Morumbi (cursando, conclusão prevista para dez/2029)",
  "Gestão Financeira — Faculdade Drummond (concluído em 2014)",
  "Inglês intermediário",
];
