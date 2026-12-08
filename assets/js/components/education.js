/** Formação acadêmica, cursos e certificações. */
import { education, certifications } from '../data/education.js';
import { site } from '../data/site.js';
import { esc, tx } from '../core/dom.js';
import { ui } from '../core/i18n.js';
import { icon } from '../core/icons.js';
import { sectionHeader } from './sectionHeader.js';

export function renderEducation() {
  const cards = education.map((e, i) => `
    <article class="edu-card reveal" style="--d:${i * 60}ms">
      <span class="edu-icon">${icon(e.type === 'degree' ? 'cap' : 'book')}</span>
      <div>
        <span class="edu-period">${tx(e.period)}</span>
        <h3>${tx(e.title)}</h3>
        <p>${tx(e.institution)}</p>
        <span class="badge ${e.status === 'in-progress' ? 'badge-live' : ''}">${esc(ui(e.status === 'in-progress' ? 'inProgress' : 'completed'))}</span>
      </div>
    </article>`).join('');
  const certs = certifications.length ? `
    <h3 class="sub-title reveal">${icon('award')}${esc(ui('certifications'))}</h3>
    <div class="edu-grid">${certifications.map((c) => `
      <article class="edu-card reveal">
        <span class="edu-icon">${icon('award')}</span>
        <div>
          ${c.year ? `<span class="edu-period">${esc(c.year)}</span>` : ''}
          <h3>${tx(c.name)}</h3><p>${tx(c.issuer)}</p>
          ${c.url ? `<a class="text-link" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(ui('viewCredential'))}${icon('arrowUpRight', { size: 14 })}</a>` : ''}
        </div>
      </article>`).join('')}</div>` : '';
  return `<div class="container">${sectionHeader(site.sections.education)}<div class="edu-grid">${cards}</div>${certs}</div>`;
}
