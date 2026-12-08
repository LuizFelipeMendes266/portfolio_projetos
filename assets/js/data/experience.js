/**
 * EXPERIÊNCIA PROFISSIONAL / EXPERIENCE
 * ------------------------------------------------------------------
 * Ordem: da mais recente para a mais antiga.
 * `end: null` significa "atual".
 * Datas no formato 'AAAA-MM'.
 */
export const experience = [
  {
    company: 'Mouts IT Consulting',
    client: 'ENGIE Brasil',
    role: { pt: 'Cientista de Dados', en: 'Data Scientist' },
    start: '2025-02',
    end: null,
    summary: {
      pt: 'Modelos de Machine Learning para reduzir perdas de geração em ativos de energia solar, do problema industrial ao deploy na nuvem.',
      en: 'Machine Learning models to reduce generation losses in solar energy assets, from the industrial problem to cloud deployment.',
    },
    highlights: [
      {
        title: { pt: 'Detecção avançada de anomalias', en: 'Advanced anomaly detection' },
        text: {
          pt: 'Liderei o desenvolvimento de modelos de ML especializados para mitigar perdas de geração, identificando falhas críticas em trackers solares, inversores e padrões de sujidade (soiling).',
          en: 'Led the development of specialized ML models to mitigate power generation loss, identifying critical failures in solar trackers, inverters and soiling patterns.',
        },
      },
      {
        title: { pt: 'MLOps de ponta a ponta', en: 'End-to-end MLOps' },
        text: {
          pt: 'Estruturei o ciclo de vida completo de ML na AWS SageMaker, levando desafios industriais complexos a deploys preditivos escaláveis na nuvem.',
          en: 'Engineered the complete ML lifecycle on AWS SageMaker, taking complex industrial challenges to scalable cloud-based predictive deployments.',
        },
      },
      {
        title: { pt: 'Impacto no negócio', en: 'Business impact' },
        text: {
          pt: 'Em conjunto com stakeholders, automatizei o monitoramento de ativos, reduzindo a necessidade de inspeções manuais e otimizando o retorno da manutenção.',
          en: 'Worked with stakeholders to automate asset monitoring, reducing manual inspection needs and optimizing maintenance ROI.',
        },
      },
    ],
    tech: ['Python', 'TensorFlow', 'Scikit-Learn', 'AWS SageMaker', 'MLOps', 'SQL', 'Git', 'EDA'],
  },
  {
    company: 'Neoenergia',
    client: null,
    companyNote: { pt: 'Grupo Iberdrola', en: 'Iberdrola Group' },
    role: { pt: 'Cientista de Dados Pleno e Desenvolvedor de Automação', en: 'Mid-Level Data Scientist & Automation Developer' },
    start: '2023-05',
    end: '2025-02',
    summary: {
      pt: 'Automação de processos, inteligência espaço-temporal e gestão de produtos de dados no setor elétrico.',
      en: 'Process automation, spatiotemporal intelligence and data product management in the power sector.',
    },
    highlights: [
      {
        title: { pt: 'Automação de processos', en: 'Process automation' },
        text: {
          pt: 'Desenvolvi e implantei frameworks de diagnóstico automatizado com Blue Prism (RPA), com foco no processamento de documentos e em operações de back-office.',
          en: 'Developed and deployed automated diagnostic frameworks using Blue Prism (RPA), focused on document processing and back-office operations.',
        },
      },
      {
        title: { pt: 'Inteligência espaço-temporal', en: 'Spatiotemporal intelligence' },
        text: {
          pt: 'Implementei algoritmos de clusterização geográfica e hierárquica para detecção estatística de anomalias em redes de geração distribuída.',
          en: 'Implemented geographic and hierarchical clustering algorithms for statistical anomaly detection across distributed generation networks.',
        },
      },
      {
        title: { pt: 'Gestão de produtos digitais', en: 'Digital product management' },
        text: {
          pt: 'Conduzi a evolução de pipelines de dados e indicadores preditivos, garantindo estabilidade dos modelos e precisão dos dashboards para decisões executivas.',
          en: 'Managed the evolution of data pipelines and predictive indicators, ensuring model stability and dashboard accuracy for executive decision-making.',
        },
      },
    ],
    tech: ['Python', 'HANA SQL', 'Azure', 'Blue Prism', 'Scikit-Learn', 'Git'],
  },
  {
    company: 'EEmovel',
    client: null,
    role: { pt: 'Cientista de Dados Jr. e Analista de Dados', en: 'Junior Data Scientist & Data Analyst' },
    start: '2022-01',
    end: '2023-05',
    summary: {
      pt: 'Soluções de ML e pipelines de dados para os mercados imobiliário e de agronegócio em escala nacional.',
      en: 'ML solutions and data pipelines for the real estate and agribusiness markets at national scale.',
    },
    highlights: [
      {
        title: { pt: 'Previsão de mercado', en: 'Market forecasting' },
        text: {
          pt: 'Desenvolvi soluções de ML de ponta a ponta para projeções nacionais de agronegócio e mercado imobiliário, melhorando a precisão das previsões.',
          en: 'Engineered end-to-end ML solutions for nationwide agribusiness and real estate projections, improving forecasting accuracy.',
        },
      },
      {
        title: { pt: 'Aquisição de dados em escala', en: 'Scalable data acquisition' },
        text: {
          pt: 'Automatizei a coleta de dados em larga escala com Scrapy, construindo pipelines robustos para alimentar plataformas analíticas em MongoDB.',
          en: 'Automated large-scale data harvesting with Scrapy, building robust pipelines feeding MongoDB-based analytics platforms.',
        },
      },
    ],
    tech: ['Python', 'Scrapy', 'GeoPandas', 'MongoDB', 'AWS', 'NLP', 'QGIS', 'Azure DevOps'],
  },
  {
    company: 'Muvin Sports',
    client: null,
    role: { pt: 'Analista de E-commerce e Financeiro', en: 'E-commerce & Financial Analyst' },
    start: '2021-07',
    end: '2022-01',
    summary: {
      pt: 'Previsões financeiras e coleta de dados para estratégias de precificação.',
      en: 'Financial forecasting and data collection for pricing strategies.',
    },
    highlights: [],
    tech: [],
  },
  {
    company: 'IPEN · IFUSP',
    client: null,
    role: { pt: 'Iniciação Científica em Difração de Nêutrons', en: 'Research Intern, Neutron Diffraction' },
    start: '2019-07',
    end: '2021-02',
    summary: {
      pt: 'Modelagem matemática e experimentos de física nuclear aplicados à ciência de materiais na USP.',
      en: 'Mathematical modeling and nuclear physics experiments applied to materials science at USP.',
    },
    highlights: [],
    tech: [],
  },
];
