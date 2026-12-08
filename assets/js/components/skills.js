/** Competências técnicas agrupadas por categoria (sem barras de porcentagem). */
import { skillGroups } from '../data/skills.js';
import { site } from '../data/site.js';
import { esc, tx } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { sectionHeader } from './sectionHeader.js';

export function renderSkills() {
  const groups = skillGroups.map((g, i) => `
    <article class="skill-card reveal" style="--d:${(i % 3) * 60}ms">
      <header><span class="skill-icon">${icon(g.icon)}</span><h3>${tx(g.title)}</h3></header>
      <ul class="skill-list">${g.items.map((s) => `
        <li class="${s.core ? 'is-core' : ''}">${tx(s.name)}${s.note ? `<small>${tx(s.note)}</small>` : ''}</li>`).join('')}
      </ul>
    </article>`).join('');
  return `<div class="container">${sectionHeader(site.sections.skills)}<div class="skills-grid">${groups}</div></div>`;
}
