/**
 * FORMAÇÃO E CERTIFICAÇÕES / EDUCATION & CERTIFICATIONS
 * ------------------------------------------------------------------
 * `status: 'in-progress'` exibe o selo "Em andamento".
 * Para adicionar uma certificação, inclua um objeto em `certifications`:
 *   { name: 'AWS Certified Machine Learning – Specialty', issuer: 'AWS',
 *     year: 2026, url: 'https://link-da-credencial' }
 * Enquanto a lista estiver vazia, o bloco de certificações não aparece.
 */
export const education = [
  {
    type: 'degree',
    title: { pt: 'Bacharelado em Física', en: "Bachelor's Degree in Physics" },
    institution: { pt: 'Universidade de São Paulo (USP)', en: 'University of São Paulo (USP)' },
    period: '2017 – 2021',
    status: 'completed',
  },
  {
    type: 'specialization',
    title: { pt: 'Especialização em IA Generativa', en: 'Gen AI Specialization' },
    institution: 'Scoras Academy',
    period: { pt: '2025 – atual', en: '2025 – present' },
    status: 'in-progress',
  },
  {
    type: 'specialization',
    title: { pt: 'Especialização em Ciência de Dados', en: 'Data Science Specialization' },
    institution: 'DNC Group',
    period: '2022 – 2023',
    status: 'completed',
  },
];

export const certifications = [
  // { name: '...', issuer: '...', year: 2026, url: '...' },
];
