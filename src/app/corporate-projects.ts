export const client = 'Petrobras';

export const companies = {
  sysManager: 'Sys Manager',
  tcs: 'Tata Consultancy Services (TCS)',
};

export const categories = ['modernization', 'maintenance', 'newProducts'] as const;
export const companyIds = ['sysManager', 'tcs'] as const;
export const projectFilters = ['all', ...categories, ...companyIds] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export const sigeconContribution = {
  pt: 'Participação em equipe no desenvolvimento e na evolução de funcionalidades de gestão de contratos, incluindo interfaces, integrações, regras de negócio, processamento assíncrono, indicadores, controle de acesso, internacionalização, testes automatizados e análise de requisitos.',
  en: 'Contributed as part of a team to developing and enhancing contract management features, including interfaces, integrations, business rules, asynchronous processing, indicators, access control, internationalization, automated testing, and requirements analysis.',
};

export const professionalExperience = {
  pt: {
    sysManager: {
      role: 'Developer OutSystems Reactive — Júnior',
      period: 'abril de 2023 a agosto de 2025',
      detail:
        'Atuação em equipe na modernização e sustentação de sistemas corporativos da Petrobras com OutSystems.',
    },
    tcs: {
      role: 'Analista Desenvolvedor OutSystems Pleno',
      period: 'agosto de 2025 a junho de 2026',
      detail: sigeconContribution.pt,
    },
  },
  en: {
    sysManager: {
      role: 'Junior OutSystems Reactive Developer',
      period: 'April 2023 to August 2025',
      detail:
        'Contributed as part of a team to modernizing and maintaining Petrobras corporate systems using OutSystems.',
    },
    tcs: {
      role: 'Mid-level OutSystems Developer Analyst',
      period: 'August 2025 to June 2026',
      detail: sigeconContribution.en,
    },
  },
};

type LocalizedText = { pt: string; en: string };

interface CorporateProject {
  acronym: string;
  name: string;
  company: (typeof companyIds)[number];
  category: (typeof categories)[number];
  icon: string;
  segment?: LocalizedText;
  description: LocalizedText;
  technologies: readonly string[];
}

export const corporateProjects: readonly CorporateProject[] = [
  {
    acronym: 'EMED',
    name: 'Sistema Integrado de Estações de Medição',
    company: 'sysManager',
    category: 'modernization',
    icon: '◴',
    segment: { pt: 'Medição', en: 'Measurement' },
    description: {
      pt: 'Contribuição em equipe para a modernização do sistema integrado de estações de medição.',
      en: 'Contributed as part of a team to modernizing the integrated measurement station system.',
    },
    technologies: ['OutSystems'],
  },
  {
    acronym: 'SGPS',
    name: 'Sistema de Gerenciamento de Processos Seletivos',
    company: 'sysManager',
    category: 'modernization',
    icon: '👥',
    segment: { pt: 'Gestão de processos seletivos', en: 'Selection process management' },
    description: {
      pt: 'Participação na modernização do sistema de gerenciamento de processos seletivos.',
      en: 'Contributed to modernizing the selection process management system.',
    },
    technologies: ['OutSystems'],
  },
  {
    acronym: 'CEOM',
    name: 'Controle de Embarcações das Operações Marítimas',
    company: 'sysManager',
    category: 'modernization',
    icon: '⚓',
    segment: { pt: 'Operações marítimas', en: 'Maritime operations' },
    description: {
      pt: 'Participação na modernização do sistema de controle de embarcações das operações marítimas.',
      en: 'Contributed to modernizing the vessel control system for maritime operations.',
    },
    technologies: ['OutSystems'],
  },
  {
    acronym: 'SPOT',
    name: 'Sistema do Portal de Transparência',
    company: 'sysManager',
    category: 'modernization',
    icon: '🔎',
    segment: { pt: 'Transparência de informações', en: 'Information transparency' },
    description: {
      pt: 'Contribuição em equipe para a modernização do Sistema do Portal de Transparência.',
      en: 'Contributed as part of a team to modernizing the transparency portal system.',
    },
    technologies: ['OutSystems'],
  },
  {
    acronym: 'ZXI4',
    name: 'Folhas TIPO',
    company: 'sysManager',
    category: 'modernization',
    icon: '📄',
    description: {
      pt: 'Participação em equipe na modernização do sistema Folhas TIPO.',
      en: 'Contributed as part of a team to modernizing the Folhas TIPO system.',
    },
    technologies: ['OutSystems'],
  },
  {
    acronym: 'Contentores',
    name: 'Contentores',
    company: 'sysManager',
    category: 'maintenance',
    icon: '📦',
    description: {
      pt: 'Atuação em equipe na sustentação do sistema Contentores.',
      en: 'Helped maintain the Contentores system as part of a team.',
    },
    technologies: ['OutSystems'],
  },
  {
    acronym: 'SIGECON',
    name: 'Sistema de Gestão de Contratos',
    company: 'tcs',
    category: 'newProducts',
    icon: '📑',
    segment: { pt: 'Gestão de contratos', en: 'Contract management' },
    description: sigeconContribution,
    technologies: ['OutSystems'],
  },
];
