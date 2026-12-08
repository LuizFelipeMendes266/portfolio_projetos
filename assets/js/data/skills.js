/**
 * COMPETÊNCIAS / SKILLS
 * ------------------------------------------------------------------
 * Agrupadas por categoria. `icon` usa um nome de assets/js/core/icons.js.
 * Itens podem ser texto simples ou { pt, en }.
 * `core: true` destaca a competência (sem barras de porcentagem).
 */
export const skillGroups = [
  {
    id: 'languages',
    icon: 'code',
    title: { pt: 'Linguagens de Programação', en: 'Programming Languages' },
    items: [
      { name: 'Python', core: true, note: { pt: 'avançado', en: 'advanced' } },
      { name: 'SQL', core: true },
      { name: 'HANA SQL' },
    ],
  },
  {
    id: 'ml',
    icon: 'chart',
    title: { pt: 'Machine Learning', en: 'Machine Learning' },
    items: [
      { name: { pt: 'Detecção de anomalias', en: 'Anomaly detection' }, core: true },
      { name: 'Forecasting', core: true },
      { name: { pt: 'Clusterização', en: 'Clustering' }, core: true },
      { name: { pt: 'Aprendizado supervisionado e não supervisionado', en: 'Supervised & unsupervised learning' } },
      { name: { pt: 'Inferência estatística', en: 'Statistical inference' } },
      { name: 'NLP' },
      { name: 'Scikit-Learn' },
      { name: 'TensorFlow' },
      { name: 'XGBoost' },
    ],
  },
  {
    id: 'ai',
    icon: 'spark',
    title: { pt: 'Inteligência Artificial', en: 'Artificial Intelligence' },
    items: [
      { name: 'LLMs', core: true },
      { name: 'RAG', core: true },
      { name: { pt: 'Agentes de IA', en: 'AI Agents' }, core: true },
      { name: 'LangChain' },
      { name: 'LangGraph' },
      { name: 'Prompt Engineering' },
    ],
  },
  {
    id: 'de',
    icon: 'pipeline',
    title: { pt: 'Engenharia de Dados', en: 'Data Engineering' },
    items: [
      { name: { pt: 'Pipelines de dados', en: 'Data pipelines' }, core: true },
      { name: 'Spark' },
      { name: 'Scrapy' },
      { name: 'MongoDB' },
      { name: 'SQL Server' },
      { name: 'GeoPandas' },
    ],
  },
  {
    id: 'cloud',
    icon: 'cloud',
    title: { pt: 'Cloud e Infraestrutura', en: 'Cloud & Infrastructure' },
    items: [
      { name: 'AWS SageMaker', core: true },
      { name: 'AWS' },
      { name: 'Azure' },
      { name: 'Azure DevOps' },
      { name: 'MLOps', core: true },
    ],
  },
  {
    id: 'viz',
    icon: 'eye',
    title: { pt: 'Visualização de Dados', en: 'Data Visualization' },
    items: [
      { name: 'Power BI', core: true },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
      { name: 'QGIS' },
    ],
  },
  {
    id: 'tools',
    icon: 'tool',
    title: { pt: 'Ferramentas e Frameworks', en: 'Tools & Frameworks' },
    items: [
      { name: 'MLflow', core: true },
      { name: 'Flask' },
      { name: 'Streamlit' },
      { name: 'Git' },
      { name: 'Blue Prism (RPA)' },
    ],
  },
];
