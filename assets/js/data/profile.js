/**
 * PERFIL / PROFILE
 * ------------------------------------------------------------------
 * Informações pessoais, links e textos das seções Hero, Sobre e Contato.
 *
 * Textos bilíngues usam o formato { pt: '...', en: '...' }.
 * Um texto simples (string) é usado igual nos dois idiomas.
 * Campos com valor `null` não são exibidos no site (veja `showPlaceholders`
 * em assets/js/data/site.js para visualizá-los durante a edição).
 */
export const profile = {
  name: 'Luiz Felipe Mendes',
  initials: 'LM',
  role: 'Data Scientist | Machine Learning | AI',
  photo: 'assets/img/profile.webp',

  // Frase curta de impacto (hero)
  headline: {
    pt: 'Da física ao Machine Learning em produção.',
    en: 'From physics to production-grade Machine Learning.',
  },

  // Descrição breve (hero)
  intro: {
    pt: 'Físico pela USP e Cientista de Dados com mais de 4 anos de experiência unindo rigor científico e Machine Learning aplicado à indústria. Especializado em detecção de anomalias, forecasting e clusterização, hoje com foco em IA Generativa, LLMs e RAG.',
    en: 'Physicist (University of São Paulo) and Data Scientist with 4+ years of experience bridging scientific rigor and industrial Machine Learning. Specialized in anomaly detection, forecasting and clustering, now focusing on Generative AI, LLMs and RAG.',
  },

  // Indicadores exibidos no hero (use apenas fatos verificáveis)
  highlights: [
    { value: '4+', label: { pt: 'anos em Ciência de Dados', en: 'years in Data Science' } },
    { value: 'USP', label: { pt: 'Bacharel em Física', en: 'B.Sc. in Physics' } },
    { value: 'AWS', label: { pt: 'MLOps com SageMaker', en: 'MLOps on SageMaker' } },
  ],

  // Disponibilidade / cargo atual (aparece no hero)
  status: {
    pt: 'Data Scientist na Mouts IT Consulting, atendendo a ENGIE Brasil',
    en: 'Data Scientist at Mouts IT Consulting, serving ENGIE Brasil',
  },

  // Seção "Sobre"
  about: {
    paragraphs: [
      {
        pt: 'Sou bacharel em Física pela Universidade de São Paulo (USP), onde atuei como pesquisador em iniciação científica no IPEN, aplicando modelagem matemática e experimentos de física nuclear (difração de nêutrons) à ciência de materiais. Essa formação moldou a forma como encaro dados: hipóteses claras, medição rigorosa e respeito à incerteza.',
        en: 'I hold a B.Sc. in Physics from the University of São Paulo (USP), where I was a research intern at IPEN, applying mathematical modeling and nuclear physics experiments (neutron diffraction) to materials science. That background shaped how I approach data: clear hypotheses, rigorous measurement and respect for uncertainty.',
      },
      {
        pt: 'Há mais de 4 anos trabalho com Ciência de Dados em setores como energia renovável, distribuição de energia, mercado imobiliário e agronegócio. Desenvolvi modelos de detecção de anomalias para ativos de geração solar, conduzi o ciclo completo de MLOps na AWS SageMaker, apliquei clusterização geográfica e hierárquica em redes de geração distribuída e construí pipelines de coleta de dados em larga escala.',
        en: 'For over 4 years I have worked in Data Science across renewable energy, power distribution, real estate and agribusiness. I have built anomaly detection models for solar generation assets, run the end-to-end MLOps lifecycle on AWS SageMaker, applied geographic and hierarchical clustering to distributed generation networks, and built large-scale data acquisition pipelines.',
      },
      {
        pt: 'Hoje aprofundo minha atuação em IA Generativa (LLMs, RAG, agentes com LangChain e LangGraph), buscando transformar problemas complexos em soluções práticas, mensuráveis e prontas para produção.',
        en: 'Today I am deepening my work in Generative AI (LLMs, RAG, agents with LangChain and LangGraph), aiming to turn complex problems into practical, measurable, production-ready solutions.',
      },
    ],
    // Pilares exibidos como cards ao lado do texto
    pillars: [
      {
        icon: 'atom',
        title: { pt: 'Pensamento científico', en: 'Scientific thinking' },
        text: { pt: 'Formação em Física: hipóteses, modelagem e inferência estatística.', en: 'Physics background: hypotheses, modeling and statistical inference.' },
      },
      {
        icon: 'chart',
        title: { pt: 'ML aplicado', en: 'Applied ML' },
        text: { pt: 'Detecção de anomalias, forecasting e clusterização em problemas reais.', en: 'Anomaly detection, forecasting and clustering on real problems.' },
      },
      {
        icon: 'cloud',
        title: { pt: 'Do notebook à produção', en: 'From notebook to production' },
        text: { pt: 'MLOps na AWS SageMaker, APIs e pipelines de dados escaláveis.', en: 'MLOps on AWS SageMaker, APIs and scalable data pipelines.' },
      },
      {
        icon: 'spark',
        title: { pt: 'IA Generativa', en: 'Generative AI' },
        text: { pt: 'LLMs, RAG e agentes de IA com LangChain e LangGraph.', en: 'LLMs, RAG and AI agents with LangChain and LangGraph.' },
      },
    ],
    languages: [
      { name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Nativo', en: 'Native' } },
      { name: { pt: 'Inglês', en: 'English' }, level: { pt: 'Avançado', en: 'Advanced' } },
    ],
  },

  // Links e contato
  links: {
    github: 'https://github.com/LuizFelipeMendes266',
    linkedin: 'https://www.linkedin.com/in/luiz-felipe-mendes-1b1963206/',
    email: 'mendesdematos858@gmail.com',
    // Currículo: coloque o PDF em assets/files/ e informe o caminho aqui,
    // por exemplo 'assets/files/luiz-mendes-resume.pdf'.
    // Se for null, o botão "Currículo" abre o LinkedIn.
    resume: 'assets/files/luiz-felipe-mendes-resume.pdf',
  },

  // Seção de contato
  contact: {
    title: {
      pt: 'Vamos construir algo com dados?',
      en: "Let's build something with data.",
    },
    text: {
      pt: 'Estou aberto a oportunidades em Data Science, Machine Learning e AI Engineering, no Brasil e no exterior, e a colaborações em projetos de IA. Fale comigo pelo canal que preferir.',
      en: "I'm open to Data Science, Machine Learning and AI Engineering opportunities, in Brazil and abroad, and to collaborations on AI projects. Reach out through whichever channel you prefer.",
    },
  },
};
