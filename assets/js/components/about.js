/** Seção "Sobre mim". */
import { profile } from '../data/profile.js';
import { site } from '../data/site.js';
import { esc, tx } from '../core/dom.js';
import { ui } from '../core/i18n.js';
import { icon } from '../core/icons.js';
import { sectionHeader } from './sectionHeader.js';

export function renderAbout() {
  const a = profile.about;
  const paragraphs = a.paragraphs.map((p) => `<p>${tx(p)}</p>`).join('');
  const pillars = a.pillars.map((p, i) => `
    <li class="pillar reveal" style="--d:${i * 60}ms">
      <span class="pillar-icon">${icon(p.icon)}</span>
      <h3>${tx(p.title)}</h3>
      <p>${tx(p.text)}</p>
    </li>`).join('');
  const langs = a.languages.map((l) => `<li><strong>${tx(l.name)}</strong><span>${tx(l.level)}</span></li>`).join('');
  return `
  <div class="container">
    ${sectionHeader(site.sections.about)}
    <div class="about-grid">
      <div class="about-media reveal">
        <div class="portrait">
          <img src="${esc(profile.photo)}" alt="${esc(profile.name)}" width="336" height="336" loading="lazy" decoding="async">
        </div>
        <div class="about-langs">
          <span class="eyebrow-sm">${esc(ui('languages'))}</span>
          <ul>${langs}</ul>
        </div>
      </div>
      <div class="about-text reveal">${paragraphs}</div>
    </div>
    <ul class="pillars">${pillars}</ul>
  </div>`;
}
