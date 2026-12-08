/** Cabeçalho padrão das seções (número, título e texto de apoio). */
import { esc, tx } from '../core/dom.js';

export function sectionHeader(s) {
  return `<header class="section-header reveal">
    <span class="section-eyebrow">${esc(s.eyebrow)}</span>
    <h2 class="section-title">${tx(s.title)}</h2>
    ${s.lead ? `<p class="section-lead">${tx(s.lead)}</p>` : ''}
  </header>`;
}
