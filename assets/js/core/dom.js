/** Utilidades de DOM e de escape de HTML. */
import { t } from './i18n.js';
import { site } from '../data/site.js';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapa texto para inserção segura em HTML. */
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

/** Traduz e escapa. */
export const tx = (v) => esc(t(v));

/** Renderiza um campo vazio como placeholder visível (apenas se showPlaceholders). */
export function placeholder(label) {
  if (!site.showPlaceholders) return '';
  return `<span class="placeholder-chip">${esc(label)}</span>`;
}

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Gera um id estável a partir de um texto. */
export const slugify = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
