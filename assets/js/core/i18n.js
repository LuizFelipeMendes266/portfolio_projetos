/**
 * Internacionalização simples (PT/EN).
 * Qualquer texto do site pode ser uma string ou um objeto { pt, en }.
 */
import { site } from '../data/site.js';

const STORAGE_KEY = 'portfolio-lang';
let current = detect();

function detect() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (site.languages.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (site.languages.includes(saved)) return saved;
  } catch { /* storage indisponível */ }
  const nav = (navigator.language || '').toLowerCase();
  if (nav.startsWith('pt')) return 'pt';
  if (nav) return 'en';
  return site.defaultLang;
}

export const getLang = () => current;

export function setLang(lang) {
  if (!site.languages.includes(lang)) return;
  current = lang;
  try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
}

/** Resolve um texto bilíngue para o idioma atual. */
export function t(value) {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  return value[current] ?? value.pt ?? value.en ?? '';
}

/** Atalho para textos da interface: ui('viewCase') */
export const ui = (key) => t(site.ui[key]);
