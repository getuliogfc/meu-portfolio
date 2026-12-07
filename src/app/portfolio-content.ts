export type Language = 'pt' | 'en';

export const profile = {
  name: 'Getulio Figueira Camelo',
  linkedin: 'https://linkedin.com/in/getuliogfc',
  github: '',
  email: '',
};

export const portfolioContent = {
  pt: {
    language: 'pt-BR',
    title: 'Getulio Figueira Camelo | Desenvolvedor OutSystems Pleno',
    description:
      'Portfólio de Getulio Figueira Camelo, Desenvolvedor OutSystems Pleno com foco em Reactive Web, ODC e integrações.',
    skip: 'Pular para o conteúdo',
    navLabel: 'Navegação principal',
    nav: ['Sobre', 'Experiência', 'Competências', 'Projetos', 'Contato'],
    light: 'Ativar tema claro',
    dark: 'Ativar tema escuro',
    switchLanguage: 'Switch to English',
    role: 'Desenvolvedor OutSystems Pleno',
    introduction:
      'Desenvolvimento de aplicações low-code e integrações, com foco em OutSystems O11, Reactive Web e ODC.',
    viewProjects: 'Ver projetos',
    citizenship: 'Cidadania brasileira e portuguesa',
    about: 'Sobre mim',
    aboutText:
      'Sou desenvolvedor OutSystems Pleno e atuo com aplicações low-code e integrações. Minha formação combina Sistemas de Informação e Marketing Digital. Minha trajetória na Força Aérea Brasileira acrescentou liderança, disciplina e responsabilidade à forma como trabalho.',
    experience: 'Experiência profissional',
    experiences: [
      {
        title: 'Experiências anteriores',
        detail: 'Empresas, períodos e responsabilidades a preencher.',
      },
      {
        title: 'Força Aérea Brasileira',
        detail:
          'Trajetória anterior marcada por liderança, disciplina e responsabilidade. Função e período a preencher.',
      },
    ],
    skills: 'Competências técnicas',
    skillGroups: ['Low-code', 'Integrações e dados', 'Web e ferramentas'],
    credentials: 'Certificações e formação',
    certifications: 'Certificações OutSystems',
    credentialNote: 'Datas e links para verificação a preencher.',
    education: 'Formação acadêmica',
    degrees: ['Sistemas de Informação · UNESA', 'Pós-graduação em Marketing Digital · ESPM'],
    projects: 'Experiência em Projetos Corporativos — Petrobras',
    projectIntro:
      'Participação no desenvolvimento, modernização e sustentação de sistemas corporativos da Petrobras, por meio da Sys Manager e da Tata Consultancy Services, utilizando a plataforma OutSystems e tecnologias complementares.',
    filterLabel: 'Filtrar projetos corporativos',
    filters: {
      all: 'Todos',
      modernization: 'Modernização',
      maintenance: 'Sustentação',
      newProducts: 'New Products',
      sysManager: 'Sys Manager',
      tcs: 'TCS',
    },
    projectMetrics: {
      all: 'sistemas corporativos da Petrobras',
      sysManager: 'projetos na Sys Manager',
      tcs: 'projeto na TCS',
      modernization: 'projetos de modernização',
      maintenance: 'projeto de sustentação',
      newProducts: 'projeto de desenvolvimento de novo produto',
    },
    businessExperience: 'Experiência em diferentes segmentos de negócio',
    technologies: 'Tecnologias utilizadas',
    contact: 'Contato',
    contactText: 'Entre em contato para conversar sobre oportunidades e projetos OutSystems.',
    emailPending: 'E-mail a preencher',
    githubPending: 'GitHub a preencher',
    download: 'Baixar currículo',
    resume: 'curriculo-getulio-figueira-camelo.html',
    top: 'Voltar ao topo',
  },
  en: {
    language: 'en',
    title: 'Getulio Figueira Camelo | Mid-level OutSystems Developer',
    description:
      'Portfolio of Getulio Figueira Camelo, a mid-level OutSystems developer focused on Reactive Web, ODC, and integrations.',
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    nav: ['About', 'Experience', 'Skills', 'Projects', 'Contact'],
    light: 'Switch to light theme',
    dark: 'Switch to dark theme',
    switchLanguage: 'Mudar para português',
    role: 'Mid-level OutSystems Developer',
    introduction:
      'I build low-code applications and integrations with a focus on OutSystems O11, Reactive Web, and ODC.',
    viewProjects: 'View projects',
    citizenship: 'Brazilian and Portuguese citizenship',
    about: 'About me',
    aboutText:
      'I am a mid-level OutSystems developer working with low-code applications and integrations. My education combines Information Systems and Digital Marketing. My time in the Brazilian Air Force shaped how I approach leadership, discipline, and responsibility at work.',
    experience: 'Professional experience',
    experiences: [
      {
        title: 'Earlier experience',
        detail: 'Employers, dates, and responsibilities to be added.',
      },
      {
        title: 'Brazilian Air Force',
        detail:
          'Earlier career shaped by leadership, discipline, and responsibility. Role and dates to be added.',
      },
    ],
    skills: 'Technical skills',
    skillGroups: ['Low-code', 'Integrations and data', 'Web and tools'],
    credentials: 'Certifications and education',
    certifications: 'OutSystems certifications',
    credentialNote: 'Dates and verification links to be added.',
    education: 'Education',
    degrees: ['Information Systems · UNESA', 'Postgraduate studies in Digital Marketing · ESPM'],
    projects: 'Corporate Project Experience — Petrobras',
    projectIntro:
      'Contributed to developing, modernizing, and maintaining Petrobras corporate systems through Sys Manager and Tata Consultancy Services, using the OutSystems platform and complementary technologies.',
    filterLabel: 'Filter corporate projects',
    filters: {
      all: 'All',
      modernization: 'Modernization',
      maintenance: 'Maintenance',
      newProducts: 'New Products',
      sysManager: 'Sys Manager',
      tcs: 'TCS',
    },
    projectMetrics: {
      all: 'Petrobras corporate systems',
      sysManager: 'projects at Sys Manager',
      tcs: 'project at TCS',
      modernization: 'modernization projects',
      maintenance: 'maintenance project',
      newProducts: 'new product development project',
    },
    businessExperience: 'Experience across several business domains',
    technologies: 'Technologies used',
    contact: 'Contact',
    contactText: 'Get in touch to discuss OutSystems opportunities and projects.',
    emailPending: 'Email address to be added',
    githubPending: 'GitHub profile to be added',
    download: 'Download résumé',
    resume: 'resume-getulio-figueira-camelo.html',
    top: 'Back to top',
  },
} satisfies Record<Language, object>;

export const skillGroups = [
  ['OutSystems O11', 'Reactive Web', 'ODC'],
  ['REST', 'SOAP', 'SQL Server', 'Postman'],
  ['JavaScript', 'CSS', 'HTML', 'Git', 'Agentic AI'],
];

export const certifications = ['Associate Reactive', 'ODC'];
