/**
 * CONFIGURAÇÃO DO SITE E TEXTOS DA INTERFACE / SITE CONFIG & UI STRINGS
 * ------------------------------------------------------------------
 * Textos fixos da interface (menus, títulos de seção, botões) nos dois idiomas.
 */
export const site = {
  url: 'https://luizfelipemendes266.github.io/portfolio_projetos/',
  defaultLang: 'en', // idioma ao abrir o site (quando o visitante ainda não escolheu)
  languages: ['pt', 'en'],

  // true = mostra no site os campos ainda não preenchidos (null), útil ao editar.
  showPlaceholders: false,

  // Itens do menu: id da seção + rótulo
  nav: [
    { id: 'about', label: { pt: 'Sobre', en: 'About' } },
    { id: 'projects', label: { pt: 'Projetos', en: 'Projects' } },
    { id: 'skills', label: { pt: 'Competências', en: 'Skills' } },
    { id: 'experience', label: { pt: 'Experiência', en: 'Experience' } },
    { id: 'education', label: { pt: 'Formação', en: 'Education' } },
    { id: 'contact', label: { pt: 'Contato', en: 'Contact' } },
  ],

  sections: {
    about: { eyebrow: '01', title: { pt: 'Sobre mim', en: 'About me' } },
    projects: {
      eyebrow: '02',
      title: { pt: 'Projetos em destaque', en: 'Featured projects' },
      lead: {
        pt: 'Estudos de caso de ponta a ponta: do problema de negócio aos dados, à modelagem e à entrega.',
        en: 'End-to-end case studies: from the business problem to data, modeling and delivery.',
      },
    },
    skills: {
      eyebrow: '03',
      title: { pt: 'Competências técnicas', en: 'Technical skills' },
      lead: {
        pt: 'Ferramentas e métodos que uso no dia a dia. Os destaques são as áreas em que tenho mais experiência prática.',
        en: 'Tools and methods I use day to day. Highlighted items are where I have the most hands-on experience.',
      },
    },
    experience: { eyebrow: '04', title: { pt: 'Experiência profissional', en: 'Professional experience' } },
    education: { eyebrow: '05', title: { pt: 'Formação e certificações', en: 'Education & certifications' } },
    contact: { eyebrow: '06', title: { pt: 'Contato', en: 'Contact' } },
  },

  ui: {
    skipToContent: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
    menu: { pt: 'Menu', en: 'Menu' },
    closeMenu: { pt: 'Fechar menu', en: 'Close menu' },
    switchLang: { pt: 'Switch to English', en: 'Mudar para português' },
    exploreProjects: { pt: 'Explorar projetos', en: 'Explore projects' },
    resume: { pt: 'Currículo', en: 'Resume' },
    downloadResume: { pt: 'Baixar currículo', en: 'Download resume' },
    viewResume: { pt: 'Ver currículo no LinkedIn', en: 'View resume on LinkedIn' },
    currently: { pt: 'Atualmente', en: 'Currently' },
    all: { pt: 'Todos', en: 'All' },
    filterLabel: { pt: 'Filtrar projetos por categoria', en: 'Filter projects by category' },
    noProjects: { pt: 'Nenhum projeto nesta categoria ainda.', en: 'No projects in this category yet.' },
    viewCase: { pt: 'Ver estudo de caso', en: 'View case study' },
    repository: { pt: 'Repositório', en: 'Repository' },
    viewRepo: { pt: 'Ver código no GitHub', en: 'View code on GitHub' },
    demo: { pt: 'Demonstração', en: 'Live demo' },
    close: { pt: 'Fechar', en: 'Close' },
    previous: { pt: 'Projeto anterior', en: 'Previous project' },
    next: { pt: 'Próximo projeto', en: 'Next project' },
    stack: { pt: 'Stack', en: 'Stack' },
    techniques: { pt: 'Técnicas', en: 'Techniques' },
    illustrative: { pt: 'Ilustração esquemática, não são dados reais', en: 'Schematic illustration, not real data' },
    lowerIsBetter: { pt: 'menor é melhor', en: 'lower is better' },
    present: { pt: 'Atual', en: 'Present' },
    client: { pt: 'Cliente', en: 'Client' },
    inProgress: { pt: 'Em andamento', en: 'In progress' },
    completed: { pt: 'Concluído', en: 'Completed' },
    languages: { pt: 'Idiomas', en: 'Languages' },
    certifications: { pt: 'Certificações', en: 'Certifications' },
    viewCredential: { pt: 'Ver credencial', en: 'View credential' },
    placeholder: { pt: 'A preencher', en: 'To be filled' },
    caseSections: {
      overview: { pt: 'Visão geral', en: 'Overview' },
      problem: { pt: 'Problema de negócio', en: 'Business problem' },
      dataset: { pt: 'Dados', en: 'Dataset' },
      methodology: { pt: 'Metodologia', en: 'Methodology' },
      implementation: { pt: 'Implementação técnica', en: 'Technical implementation' },
      results: { pt: 'Resultados', en: 'Results' },
      technologies: { pt: 'Tecnologias', en: 'Technologies' },
      repository: { pt: 'Repositório', en: 'Repository' },
    },
    footer: {
      pt: 'Feito com HTML, CSS e JavaScript. Código aberto no GitHub.',
      en: 'Built with HTML, CSS and JavaScript. Open source on GitHub.',
    },
    backToTop: { pt: 'Voltar ao topo', en: 'Back to top' },
    emailCopied: { pt: 'E-mail copiado', en: 'Email copied' },
    copyEmail: { pt: 'Copiar e-mail', en: 'Copy email' },
  },

  meta: {
    title: {
      pt: 'Luiz Felipe Mendes | Data Scientist · Machine Learning · AI',
      en: 'Luiz Felipe Mendes | Data Scientist · Machine Learning · AI',
    },
    description: {
      pt: 'Portfólio de Luiz Felipe Mendes, físico (USP) e Cientista de Dados: detecção de anomalias, forecasting, MLOps e IA Generativa.',
      en: 'Portfolio of Luiz Felipe Mendes, physicist (USP) and Data Scientist: anomaly detection, forecasting, MLOps and Generative AI.',
    },
  },
};
