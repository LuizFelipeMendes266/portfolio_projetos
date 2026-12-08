/** Linha do tempo de experiência profissional. */
import { experience } from '../data/experience.js';
import { site } from '../data/site.js';
import { esc, tx } from '../core/dom.js';
import { getLang, ui } from '../core/i18n.js';
import { sectionHeader } from './sectionHeader.js';

function formatDate(ym) {
  if (!ym) return ui('present');
  const [y, m] = ym.split('-').map(Number);
  const months = getLang() === 'pt'
    ? ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[m - 1]} ${y}`;
}

function duration(start, end) {
  const [y1, m1] = start.split('-').map(Number);
  const now = new Date();
  const [y2, m2] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const months = (y2 - y1) * 12 + (m2 - m1);
  const y = Math.floor(months / 12), m = months % 12;
  const pt = getLang() === 'pt';
  const parts = [];
  if (y) parts.push(`${y} ${pt ? (y > 1 ? 'anos' : 'ano') : (y > 1 ? 'yrs' : 'yr')}`);
  if (m) parts.push(`${m} ${pt ? (m > 1 ? 'meses' : 'mês') : (m > 1 ? 'mos' : 'mo')}`);
  return parts.join(' ');
}

export function renderExperience() {
  const items = experience.map((e, i) => `
    <li class="tl-item reveal${e.end ? '' : ' is-current'}" style="--d:${i * 40}ms">
      <span class="tl-dot" aria-hidden="true"></span>
      <div class="tl-meta">
        <time datetime="${esc(e.start)}">${esc(formatDate(e.start))}</time> — <time${e.end ? ` datetime="${esc(e.end)}"` : ''}>${esc(formatDate(e.end))}</time>
        <span class="tl-duration">${esc(duration(e.start, e.end))}</span>
      </div>
      <article class="tl-card">
        <header>
          <h3>${tx(e.role)}</h3>
          <p class="tl-company">${esc(e.company)}${e.companyNote ? ` <span>· ${tx(e.companyNote)}</span>` : ''}${e.client ? ` <span class="tl-client">${esc(ui('client'))}: ${esc(e.client)}</span>` : ''}</p>
        </header>
        ${e.summary ? `<p class="tl-summary">${tx(e.summary)}</p>` : ''}
        ${e.highlights?.length ? `<ul class="tl-highlights">${e.highlights.map((h) => `<li><strong>${tx(h.title)}</strong>${tx(h.text)}</li>`).join('')}</ul>` : ''}
        ${e.tech?.length ? `<ul class="chips chips-sm">${e.tech.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      </article>
    </li>`).join('');
  return `<div class="container">${sectionHeader(site.sections.experience)}<ol class="timeline">${items}</ol></div>`;
}
